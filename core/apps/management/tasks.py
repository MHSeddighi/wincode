import gzip
import io
import logging

import jdatetime
from celery import shared_task, current_task
from django.core import management
from django.core.files.storage import default_storage
from django.utils import timezone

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


@shared_task()
def create_restore_file():
    current_task.update_state(
        state="PROGRESS"
    )

    now = jdatetime.datetime.fromgregorian(
        datetime=timezone.make_naive(timezone.now())
    )

    data = io.StringIO()
    management.call_command(
        "dumpdata", exclude=["management", "django_celery_results"], stdout=data
    )
    data.seek(0)

    output = io.BytesIO()
    with gzip.GzipFile(fileobj=output, mode="wb") as gzip_stream:
        gzip_stream.write(data.getvalue().encode("utf-8"))
    output.seek(0)

    path = default_storage.save(f'exports/wincode-{now.strftime("%Y%m%d%H%M%S")}.json.gz', output)

    return {"path": default_storage.url(path)}
