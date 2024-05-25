from rest_framework import generics, views, mixins
from django.http import JsonResponse
from django.db import transaction, models

import pandas as pd
import jdatetime

from .models import Document
from ..prefixes.models import Prefix
from .serializers import *

class ParseDocument(views.APIView):
    def parse_excel_file(self, file):
        df = pd.read_excel(file)
        
        prefixes = []
        for row in df.itertuples():
            prefixes.append({
                'state': row[2],
                'city': row[3],
                'operator': row[4],
                'number': str(row[5]),
                'scpc': row[6],
                'center': row[7],
                'stateNumber': str(row[8]),
                'range': {
                    'min': int(row[9].split('-')[0].strip()),
                    'max': int(row[9].split('-')[1].strip()),
                },
            })
        
        return prefixes
    
    def post(self, request):
        document = Document(
            creator=request.user,
            status=Document.Status.INITIATED,
            data_file=request.FILES['file']
        )
        
        parse_result = self.parse_excel_file(document.data_file)
        
        document.save()     

        return JsonResponse({'prefixes': parse_result}, status=200)


class ImportISMN(views.APIView):
    def parse_date(self, date_str):
        try:
            return jdatetime.datetime.strptime(date_str , "%Y/%m/%d").date().togregorian()
        except:
            return jdatetime.datetime.now().date().togregorian()
        
    def generate_report(self, failed_rows):
        if not failed_rows:
            return '.تمام سطر ها با موفقیت بازیابی شدند'
        else:
            return 'بازیابی سطر های زیر با مشکل مواجه شد:' + '\n' + '\n'.join(['- ' + r for r in failed_rows])
    
    @transaction.atomic
    def post(self, request):
        Prefix.objects.all().delete()
        Document.objects.all().delete()
        
        df = pd.read_excel(request.FILES['file'])
        
        df = df.astype(str)
        df[df.columns[0]] = df[df.columns[0]].apply(lambda x: x.lstrip('0'))
        df[df.columns[5]] = df[df.columns[5]].apply(lambda x: x.lstrip('0'))
        df = df.replace(r'^\s*-\s*$', None, regex=True)
        
        failed_rows = []
        documents = dict()
                
        for (date_str, doc_number), frame in df.groupby([df.columns[7], df.columns[8]]):
            if not doc_number in documents:
                document = Document.objects.create(
                    creator=request.user,
                    status=Document.Status.CONFIRMED,
                    number=doc_number,
                    signed_at=self.parse_date(date_str),
                )
                documents[doc_number] = document
            else:
                document = documents[doc_number]
            
            for row in frame.itertuples():
                try:
                    if not row[1] or not row[2]:
                        region = None
                        code = row[1] or row[2]
                    else:
                        region = row[1]
                        code = row[2]
                    
                    Prefix.objects.create(
                        document=document,
                        is_active=True,
                        code=code,
                        region=region,
                        city=row[5],
                        state=row[7],
                        operator=row[4],
                        system_type=row[10],
                        center_type=row[11],
                        range_min=int((row[3] or '0-0').split('-')[0].strip()),
                        range_max=int((row[3] or '0-0').split('-')[1].strip()),
                    )
                except:
                    failed_rows.append(f'{row[0] + 2}')
        
        return JsonResponse({'report': self.generate_report(failed_rows)}, status=200)


class DocumentList(generics.GenericAPIView, mixins.ListModelMixin):
    serializer_class = DocumentListSerializer
    queryset = Document.objects.all().select_related('creator').order_by(models.F('number').desc(nulls_last=True))

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)


class LastDocument(generics.RetrieveAPIView):
    serializer_class = LastDocumentSerializer
    queryset = Document.objects.all().select_related('creator').order_by(models.F('number').desc(nulls_last=True)).first()
    
    def get(self, request):
        instance = self.get_queryset()
        serializer = self.get_serializer(instance)
        return JsonResponse(serializer.data)
