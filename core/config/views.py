import json

from django.http import HttpResponseNotFound, JsonResponse
from drf_yasg import openapi
from drf_yasg.views import get_schema_view
from rest_framework import permissions

from .celery import app

schema_view = get_schema_view(
    openapi.Info(
        title="Wincode",
        default_version="v1",
        description="Wincode API documentation",
    ),
    public=True,
    permission_classes=[permissions.IsAdminUser],
)


def handle404(request, exception):
    accept = request.META.get("HTTP_ACCEPT", "")
    content_type = request.content_type
    if "text/html" in accept:
        return HttpResponseNotFound("<b>Page not found</b>")
    if "application/json" in content_type:
        return JsonResponse(data={"message": "Route not found"}, status=404)
    return HttpResponseNotFound("Not found")


def celery_state(request):
    """ A view to report the progress to the user """
    task_id = request.GET['task']
    task = app.AsyncResult(task_id)
    return JsonResponse({
        "state": task.state,
        "result": task.result
    })
