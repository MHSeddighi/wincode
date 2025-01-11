import io
from datetime import datetime

import jdatetime
import pandas as pd
from django.db import models
from django.http import HttpResponse, JsonResponse
from django.utils import timezone
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import generics, mixins, views
from rest_framework.exceptions import ValidationError
from utils.normalizers import persian_normalize
from utils.office import generate_document_file

from ..prefixes.models import MatchCase, MatchStatus, Prefix
from . import serializers
from .models import Document


class ParseDocument(views.APIView):
    def parse_excel_file(self, file):
        df = pd.read_excel(file, dtype=str)

        prefixes = []
        failed_rows = []
        for row in df.itertuples():
            try:
                prefixes.append(
                    {
                        "state": row[2],
                        "city": row[3],
                        "operator": row[4],
                        "code": str(row[5])[: min(4, len(str(row[5])))],
                        "scpc": row[6],
                        "center_name": row[7],
                        "region": str(row[8]).lstrip("0"),
                        "center_type": "LX",
                        "range_min": max(int(row[9].split("-")[0].strip()), 0),
                        "range_max": max(int(row[9].split("-")[1].strip()), 0),
                    }
                )
            except Exception:
                failed_rows.append(f"{row[0] + 2}")

        return prefixes, failed_rows

    def generate_report(self, failed_rows):
        if not failed_rows:
            return ".تمام سطر ها با موفقیت خوانده شدند"
        else:
            if len(failed_rows) > 10:
                return "خواندن بیش از 10 سطر با مشکل مواجه شد."
            else:
                return (
                    "خواندن سطر های زیر با مشکل مواجه شد:"
                    + "\n"
                    + "\n".join(["- " + r for r in failed_rows])
                )

    def post(self, request):
        existing_document = Document.objects.filter(
            status__in=[Document.Status.PENDING]
        ).first()
        if existing_document:
            raise ValidationError("ثبت سند جدید ممکن نیست. یک سند در انتظار تایید است.")

        document = Document(
            created_at=timezone.now(),
            creator=request.user,
            status=Document.Status.INITIATED,
            source=Document.Source.IMPORT,
            data_file=request.FILES["file"],
        )

        parse_result, failed_rows = self.parse_excel_file(document.data_file)

        document.save()

        doc = serializers.DocumentCreateSerializer()

        return JsonResponse(
            {
                "prefixes": parse_result,
                "document": doc.to_representation(instance=document),
                "report": self.generate_report(failed_rows),
            },
            status=200,
        )


class ImportISMN(views.APIView):
    can = "change_setting"

    def parse_date(self, date_str):
        try:
            y, m, d = map(int, date_str.split("/"))
            if 1300 <= y <= 1310:
                date_str = date_str.replace(str(y), str(y + 100))
            return (
                jdatetime.datetime.strptime(date_str, "%Y/%m/%d").date().togregorian()
            )
        except Exception:
            return jdatetime.datetime.now().date().togregorian()

    def generate_report(self, failed_rows):
        if not failed_rows:
            return ".تمام سطر ها با موفقیت خوانده شدند"
        else:
            if len(failed_rows) > 10:
                return "خواندن بیش از 10 سطر با مشکل مواجه شد."
            else:
                return (
                    "خواندن سطر های زیر با مشکل مواجه شد:"
                    + "\n"
                    + "\n".join(["- " + r for r in failed_rows])
                )

    # @transaction.atomic
    def post(self, request):
        Prefix.objects.filter(document__isnull=False).delete()
        Document.objects.all().delete()

        df = pd.read_excel(request.FILES["file"])

        df = df.astype(str)
        df[df.columns[0]] = df[df.columns[0]].apply(lambda x: x.lstrip("0"))
        df[df.columns[5]] = df[df.columns[5]].apply(lambda x: x.lstrip("0"))
        df = df.replace(r"^\s*-\s*$", None, regex=True)

        failed_rows = []
        documents = dict()

        for (date_str, doc_number), frame in df.groupby([df.columns[7], df.columns[8]]):
            if doc_number not in documents:
                document = Document.objects.create(
                    creator=request.user,
                    status=Document.Status.CONFIRMED,
                    source=Document.Source.INITIAL,
                    execution=Document.Execution.EXECUTED,
                    number=doc_number,
                    created_at=self.parse_date(date_str),
                    signed_at=self.parse_date(date_str),
                    exec_at=self.parse_date(date_str),
                )
                documents[doc_number] = document
            else:
                document = documents[doc_number]

            prefixes = []
            for row in frame.itertuples():
                try:
                    if not row[1] or not row[2]:
                        region = None
                        code = row[1] or row[2]
                    else:
                        region = row[1]
                        code = row[2]

                    if not code:
                        raise Exception("Code is empty")

                    prefixes.append(
                        Prefix(
                            document=document,
                            is_active=True,
                            code=code,
                            region=region,
                            city=persian_normalize(row[5]),
                            state=persian_normalize(row[7]),
                            operator=persian_normalize(row[4]),
                            system_type=row[10],
                            center_type=row[11],
                            matched_status=MatchStatus.NEW_PREFIX,
                            range_min=int((row[3] or "0-0").split("-")[0].strip()),
                            range_max=int((row[3] or "0-0").split("-")[1].strip()),
                        )
                    )
                except Exception as e:
                    print(row, e)
                    failed_rows.append(f"{row[0] + 2}")
            Prefix.objects.bulk_create(prefixes)

        return JsonResponse({"report": self.generate_report(failed_rows)}, status=200)


class DocumentList(generics.GenericAPIView, mixins.ListModelMixin):
    serializer_class = serializers.DocumentListSerializer
    queryset = (
        Document.objects.all_active()
        .select_related("creator")
        .order_by(models.F("number").desc(nulls_last=False))
    )
    filter_backends = [DjangoFilterBackend]
    filterset_fields = {
        "number": ["exact", "in", "startswith"],
    }

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)


class DocumentDetail(generics.RetrieveAPIView):
    serializer_class = serializers.DocumentDetailSerializer
    queryset = Document.objects.all_active()
    lookup_field = "number"


class LastDocument(generics.RetrieveAPIView):
    serializer_class = serializers.LastDocumentSerializer

    def get(self, request):
        instance = (
            Document.objects.all_active()
            .select_related("creator")
            .order_by(models.F("number").desc(nulls_last=True))
            .first()
        )
        serializer = self.get_serializer(instance)
        return JsonResponse(serializer.data)


class CreateDocument(generics.CreateAPIView):
    can = "add_document"
    serializer_class = serializers.DocumentCreateSerializer
    queryset = Document.objects.all()

    def perform_create(self, serializer):
        existing_document = Document.objects.filter(
            status__in=[Document.Status.PENDING]
        ).first()
        if existing_document:
            raise ValidationError("ثبت سند جدید ممکن نیست. یک سند در انتظار تایید است.")

        serializer.save(
            created_at=timezone.now(),
            creator=self.request.user,
            status=Document.Status.INITIATED,
            source=Document.Source.MANUAL,
        )


class UpdateDocument(generics.UpdateAPIView):
    can = "add_document"
    serializer_class = serializers.DocumentUpdateSerializer
    queryset = Document.objects.all()
    lookup_field = "uuid"

    def perform_update(self, serializer):
        instance = self.get_object()
        if instance.status != Document.Status.INITIATED:
            raise ValidationError("امکان ویرایش سند فقط در وضعیت ابتدایی وجود دارد.")
        existing_document = Document.objects.filter(
            status__in=[Document.Status.PENDING]
        ).first()
        if existing_document:
            raise ValidationError("ثبت سند جدید ممکن نیست. یک سند در انتظار تایید است.")

        serializer.save(instance=instance)


class ComparePrefixes(views.APIView):
    def match_name(self, name1, name2):
        return name1 == name2

    def compare(self, old, new):
        match_query = MatchCase.objects.filter(
            old_range_min=old.range_min,
            old_range_max=old.range_max,
            new_range_min=new.range_min,
            new_range_max=new.range_max,
            match_operator=self.match_name(old.operator, new.operator),
        )
        return match_query.first() if match_query.exists() else None

    def compare_prefix(self, prefix):
        parent_query = Prefix.objects.all_active().filter(
            code=prefix["code"], region=prefix["region"]
        )
        if parent_query.exists():
            parent = parent_query.first()
            match = self.compare(
                serializers.PrefixComparableFields(
                    parent.range_min, parent.range_max, parent.operator
                ),
                serializers.PrefixComparableFields(
                    prefix["range_min"], prefix["range_max"], prefix["operator"]
                ),
            )

            parent_serializer = serializers.PrefixParentSerializer()
            if match:
                return {
                    "range_min": match.result_range_min,
                    "range_max": match.result_range_max,
                    "matched_status": match.result_status,
                    "matched_parent": parent_serializer.to_representation(
                        instance=parent
                    ),
                }
            else:
                return {
                    "matched_status": MatchStatus.NO_ACTION,
                    "matched_parent": parent_serializer.to_representation(
                        instance=parent
                    ),
                }
        else:
            return {
                "matched_status": MatchStatus.NEW_PREFIX,
                "matched_parent": None,
            }

    def compare_prefix_parent(self, prefix_data):
        parent_id = (prefix_data.get("matched_parent", None) or {"id": None}).get("id")
        status = prefix_data.get("matched_status", None)
        if parent_id:
            parent = Prefix.objects.get(id=parent_id)
            parent_serializer = serializers.PrefixParentSerializer()

            if not status:
                oc = parent.operator != prefix_data.get("operator")
                rc = parent.range_min != prefix_data.get(
                    "range_min"
                ) or parent.range_max != prefix_data.get("range_max")

                if oc and rc:
                    status = MatchStatus.NEW_PREFIX
                elif oc:
                    status = MatchStatus.OPERATOR_CHANGE
                elif rc:
                    status = MatchStatus.LENGTH_FIX
                else:
                    status = MatchStatus.NO_ACTION

            return {
                "matched_status": status,
                "matched_parent": parent_serializer.to_representation(instance=parent),
            }
        else:
            raise ValidationError("Parent not found.")

    def remove_duplicates(self, prefixes):
        prefixes_by_full_code = dict()
        for prefix in prefixes:
            full_code = (prefix["region"], prefix["code"])
            prefixes_by_full_code[full_code] = [
                *prefixes_by_full_code.get(full_code, []),
                prefix,
            ]
        unique_prefixes = []
        for prefix_group in prefixes_by_full_code.values():
            result_prefix = prefix_group[0]
            for prefix in prefix_group[1:]:
                compare_result = self.compare(
                    serializers.PrefixComparableFields(
                        result_prefix["range_min"],
                        result_prefix["range_max"],
                        result_prefix["operator"],
                    ),
                    serializers.PrefixComparableFields(
                        prefix["range_min"], prefix["range_max"], prefix["operator"]
                    ),
                )
                if compare_result:
                    result_prefix = {
                        **result_prefix,
                        "range_min": compare_result.result_range_min,
                        "range_max": compare_result.result_range_max,
                    }
            unique_prefixes.append(result_prefix)
        return unique_prefixes

    def post(self, request):
        return JsonResponse(
            {
                "prefixes": [
                    *[
                        {**prefix, **self.compare_prefix(prefix)}
                        for prefix in self.remove_duplicates(request.data["prefixes"])
                        if "matched_parent" not in prefix
                    ],
                    *[
                        {**prefix, **self.compare_prefix_parent(prefix)}
                        for prefix in request.data["prefixes"]
                        if "matched_parent" in prefix
                    ],
                ]
            }
        )


class ConfirmDocumentView(generics.UpdateAPIView):
    can = "change_document"
    serializer_class = serializers.DocumentConfirmSerializer
    queryset = Document.objects.all()
    lookup_field = "uuid"

    def perform_update(self, serializer):
        instance = self.get_object()
        if instance.status != Document.Status.PENDING:
            raise ValidationError("امکان تایید سند فقط در وضعیت انتظار وجود دارد.")
        serializer.save(instance=instance)


class ExecDocumentView(generics.UpdateAPIView):
    can = "change_document"
    serializer_class = serializers.DocumentExecSerializer
    queryset = Document.objects.all()
    lookup_field = "uuid"

    def perform_update(self, serializer):
        instance = self.get_object()
        if instance.status != Document.Status.CONFIRMED:
            raise ValidationError("امکان اجرای سند فقط در وضعیت تایید شده وجود دارد.")
        serializer.save(instance=instance)


class DeleteDocument(generics.DestroyAPIView):
    can = "delete_document"
    serializer_class = serializers.DocumentDetailSerializer
    queryset = Document.objects.all()
    lookup_field = "uuid"

    def perform_destroy(self, instance):
        if instance.number != Document.objects.max_number():
            raise ValidationError("امکان حذف سند فقط برای آخرین سند وجود دارد.")

        for prefix in instance.prefixes.all():
            if prefix.matched_parent:
                prefix.matched_parent.is_active = True
                prefix.matched_parent.save()
            prefix.delete()

        instance.delete()


class DocumentFileView(generics.GenericAPIView):
    serializer_class = serializers.DocumentSerializer
    queryset = Document.objects.all()
    lookup_field = "uuid"

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return serializer.data

    def get(self, request, *args, **kwargs):
        data = self.retrieve(request, *args, **kwargs)

        buffer = generate_document_file(data)

        response = HttpResponse(
            buffer,
            content_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        )
        response["Content-Disposition"] = 'attachment; filename="document.docx"'
        return response


class DocumentRemoveDoc(generics.GenericAPIView):
    serializer_class = serializers.PrefixRemoveDocSerializer
    queryset = Document.objects.all()
    lookup_field = "uuid"

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        prefixes = [
            *[
                prefix.matched_parent
                for prefix in instance.prefixes.all()
                if prefix.matched_status
                in [
                    MatchStatus.LENGTH_FIX,
                    MatchStatus.EDIT_PREFIX,
                    MatchStatus.NEW_PREFIX,
                ]
                if prefix.matched_parent
            ],
            *[prefix for prefix in instance.deleted_prefixes.all()],
        ]
        serializer = self.get_serializer(prefixes, many=True)
        return serializer.data

    def get(self, request, *args, **kwargs):
        data = self.retrieve(request, *args, **kwargs)

        df = pd.DataFrame(data)
        custom_headers = {
            "action": "ACT",
            "code": "CODE",
            "prefix": "PREFIX",
            "range": "MIN-MAX",
            "dest": "DEST",
        }
        df.rename(columns=custom_headers, inplace=True)

        output = io.BytesIO()
        df.to_excel(output, index=False, engine="openpyxl")
        output.seek(0)

        response = HttpResponse(
            output,
            content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        )
        response["Content-Disposition"] = 'attachment; filename="remove.xlsx"'
        return response


class DocumentRunDoc(generics.GenericAPIView):
    serializer_class = serializers.PrefixRunDocSerializer
    queryset = Document.objects.all()
    lookup_field = "uuid"

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        prefixes = [
            prefix
            for prefix in instance.prefixes.all()
            if prefix.matched_status
            in [MatchStatus.LENGTH_FIX, MatchStatus.NEW_PREFIX, MatchStatus.EDIT_PREFIX]
        ]
        serializer = self.get_serializer(prefixes, many=True)
        return serializer.data

    def get(self, request, *args, **kwargs):
        data = self.retrieve(request, *args, **kwargs)

        df = pd.DataFrame(data)
        custom_headers = {
            "locality": "LOCALITY",
            "action": "ACT",
            "code": "CODE",
            "prefix": "PREFIX",
            "range": "MIN-MAX",
            "dest": "DEST",
        }
        df.rename(columns=custom_headers, inplace=True)

        output = io.BytesIO()
        df.to_excel(output, index=False, engine="openpyxl")
        output.seek(0)

        response = HttpResponse(
            output,
            content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        )
        response["Content-Disposition"] = 'attachment; filename="exec.xlsx"'
        return response
