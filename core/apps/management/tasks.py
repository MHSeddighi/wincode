import logging

from celery import shared_task
from django.core import management

from apps.management.models import LoadDataRecord

logger = logging.getLogger(__name__)


@shared_task()
def restore_task(record_id):
    logger.info(f"Restoring data from record {record_id}")
    instance = LoadDataRecord.objects.get(id=record_id)
    try:
        management.call_command(
            "loaddata",
            instance.file.path,
            exclude=["management", "django_celery_results"],
        )
        instance.status = LoadDataRecord.Status.SUCCESS
    except management.CommandError as e:
        instance.status = LoadDataRecord.Status.FAILURE
        instance.log = str(e)
    instance.save()
