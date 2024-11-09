from django.core.files.storage import default_storage
from django.http import JsonResponse
from rest_framework import views
import uuid

from django.conf import settings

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
