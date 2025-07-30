import io
import uuid

import pandas as pd
from django.conf import settings
from django.contrib.postgres.search import TrigramSimilarity
from django.core.files.storage import default_storage
from django.db import models
from django.http import HttpResponse, JsonResponse
from django_filters.rest_framework import DjangoFilterBackend
from openpyxl import load_workbook
from rest_framework import filters, generics, views, response
from django.db.models.functions import Concat, Length, Greatest
from django.db.models import Value as V, F, Min, Max
from django.db.models.functions import Substr
from extra_settings.models import Setting

from utils.jcal import gregorian_to_jalali

from apps.international.filters import PrefixFilter

# from apps.international.filters import PrefixFilter
from apps.international.models import I18nPrefix
from apps.international.serializers import PrefixSerializer, ValueSerializer, PrefixLevelSerializer
from apps.international.tasks import restore_i18n_task
import jdatetime
from django.utils import timezone



class Import(views.APIView):
    can = "change_setting"

    def post(self, request):
        filename = str(uuid.uuid4())
        file = request.FILES["file"]
        path = f"international/raw/{filename}"
        default_storage.save(path, file)

        async_state = restore_i18n_task.delay(path)

        return JsonResponse({"id": async_state.task_id}, status=200)
    

class Info(views.APIView):
    def get(self, request):
        updated_at = Setting.get(name="INTERNATIONAL_UPDATED_AT")
        updated_at = timezone.make_naive(updated_at)
        
        jdatetime.set_locale(jdatetime.FA_LOCALE)
        updated_at = gregorian_to_jalali(updated_at)
        
        return JsonResponse({"updated_at": updated_at.strftime("%d %B %Y")}, status=200)

class PrefixList(generics.ListAPIView):
    queryset = I18nPrefix.objects.all()
    # serializer_class = PrefixSerializer
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    ordering_fields = [
        "zone",
        "code",
        "region",
        "country",
        "location",
        "operator",
        "type",
        "sub_type",
        "range_min",
        "range_max",
        "description",
        "updated_at",
        "reference_number",
        "document_number",
    ]
    # ordering = []
    filterset_class = PrefixFilter
    
    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        
        request = self.request
        level = request.GET.get('level')
        if level is not None and level != '':
            try:
                level = int(level)
            except ValueError:
                level = None
        if level:
            queryset = queryset.order_by()
            queryset = queryset.annotate(
                full_code=Concat('region', 'code'),
                offset=Greatest(Length('full_code') - V(level), V(0)),
            ).annotate(
                region2=Substr(F('full_code'), 1, level),
                code2=V(''),
                range_min2=F('range_min') - Length('region') + F('offset'),
                range_max2=F('range_max') - Length('region') + F('offset'),
            ).values('region2').annotate(
                min_range=Min('range_min2'),
                max_range=Max('range_max2')
            ).values('region2', 'min_range', 'max_range')
            ordering = request.GET.get('ordering', [])
            if 'region' in ordering:
                queryset = queryset.order_by('region2')
            if '-region' in ordering:
                queryset = queryset.order_by('-region2')
        else:
            queryset = queryset.annotate(
                region2=F('region'),
                code2=F('code'),
                range_min2=F('range_min'),
                range_max2=F('range_max'),
            )

        page = self.paginate_queryset(queryset)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)

        serializer = self.get_serializer(queryset, many=True)
        return response.Response(serializer.data)

    def get_queryset(self):
        queryset = super().get_queryset()
        return queryset

    def get_serializer_class(self):
        if self.request.GET.get('level') is not None and self.request.GET.get('level') != '':
            return PrefixLevelSerializer
        return PrefixSerializer


class ValueList(generics.ListAPIView):
    serializer_class = ValueSerializer

    def get_queryset(self):
        query = self.request.query_params.get("q")
        field = self.kwargs["field"]

        base = I18nPrefix.objects.all()

        if query:
            base = base.annotate(sim=TrigramSimilarity(field, query)).order_by("-sim")
        else:
            base = base.order_by(field)

        return (
            base.values(field=models.F(field))
            .filter(**{f"{field}__isnull": False})
            .distinct()
        )


class ExportPrefixes(generics.GenericAPIView):
    queryset = I18nPrefix.objects.all()
    filter_backends = [filters.OrderingFilter, DjangoFilterBackend]
    ordering_fields = [
        "zone",
        "code",
        "region",
        "country",
        "location",
        "operator",
        "type",
        "sub_type",
        "range_min",
        "range_max",
        "description",
        "updated_at",
        "reference_number",
        "document_number",
    ]
    # ordering = []
    filterset_class = PrefixFilter

    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        
        
        request = self.request
        level = request.GET.get('level')
        if level is not None and level != '':
            try:
                level = int(level)
            except ValueError:
                level = None
        if level:
            queryset = queryset.order_by()
            queryset = queryset.annotate(
                full_code=Concat('region', 'code'),
                offset=Greatest(Length('full_code') - V(level), V(0)),
            ).annotate(
                region2=Substr(F('full_code'), 1, level),
                code2=V(''),
                range_min2=F('range_min') + F('offset'),
                range_max2=F('range_max') + F('offset'),
            ).values('region2').annotate(
                min_range=Min('range_min2'),
                max_range=Max('range_max2')
            ).values('region2', 'min_range', 'max_range')
        else:
            queryset = queryset.annotate(
                region2=F('region'),
                code2=F('code'),
                range_min2=F('range_min'),
                range_max2=F('range_max'),
            )
        
        
        serializer = self.get_serializer(queryset, many=True)
        df = pd.DataFrame(serializer.data)

        level = request.GET.get('level')
        if level is not None and level != '':
            result = []
            for index, row in df.iterrows():
                data = row.to_dict()
                result.append({
                    "CODE": data["region"],
                    "RANGE MIN": data["range_min"],
                    "RANGE MAX": data["range_max"],
                })
            return result

        result = []
        for group_name, group_df in df.groupby("zone"):
            result.append({"COUNTRY NAME": str(group_name).upper()})
            for sub_group_name, sub_group_df in group_df.groupby("country"):
                result.append({"COUNTRY NAME": ""})
                result.append({"COUNTRY NAME": "ISC OPERATION:"})
                result.append({"COUNTRY NAME": ""})
                for index, row in sub_group_df.iterrows():
                    data = row.to_dict()
                    result.append(
                        {
                            "COUNTRY NAME": data["country"],
                            "CODE": data["region"],
                            "AREA CODE": data["code"],
                            "MIN": data["range_min"],
                            "MAX": data["range_max"],
                            "TYPE": data["type"],
                            "SUBTYPE / USAGE": data["sub_type"],
                            "LOCATION": data["location"],
                            "OPERATOR NAME": data["operator"],
                            "UPDATE": data["updated_at"],
                            "REF. NO.": data["reference_number"],
                            "DOC. NO.": data["document_number"],
                            "COMMENTS": data["description"],
                        }
                    )

        return result
    
    def get_queryset(self):
        queryset = super().get_queryset()
            
        return queryset

    def get(self, request, *args, **kwargs):
        data = self.list(request, *args, **kwargs)
        df = pd.DataFrame(data)
        # df.rename(columns=custom_headers, inplace=True)

        output = io.BytesIO()
        df.to_excel(output, index=False, engine="openpyxl")
        output.seek(0)

        workbook = load_workbook(output)
        # sheet = workbook.active
        # sheet.sheet_view.rightToLeft = True

        # Save the modified workbook to a new BytesIO object
        response_output = io.BytesIO()
        workbook.save(response_output)
        response_output.seek(0)

        # Return the file as a response
        response = HttpResponse(
            response_output,
            content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        )
        response["Content-Disposition"] = 'attachment; filename="output.xlsx"'
        return response
    
    def get_serializer_class(self):
        if self.request.GET.get('level') is not None and self.request.GET.get('level') != '':
            return PrefixLevelSerializer
        return PrefixSerializer
