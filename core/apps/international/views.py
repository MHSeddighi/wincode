import uuid

from django.conf import settings
from django.contrib.postgres.search import TrigramSimilarity
from django.core.files.storage import default_storage
from django.db import models
from django.http import JsonResponse
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, generics, views

from apps.international.filters import PrefixFilter

# from apps.international.filters import PrefixFilter
from apps.international.models import I18nPrefix
from apps.international.serializers import PrefixSerializer, ValueSerializer
from apps.international.tasks import restore_i18n_task


class Import(views.APIView):
    can = "change_setting"

    def post(self, request):
        filename = str(uuid.uuid4())
        file = request.FILES["file"]
        path = f"international/raw/{filename}"
        default_storage.save(path, file)

        async_state = restore_i18n_task.delay(path)

        return JsonResponse({"id": async_state.task_id}, status=200)


class PrefixList(generics.ListAPIView):
    queryset = I18nPrefix.objects.all()
    serializer_class = PrefixSerializer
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
