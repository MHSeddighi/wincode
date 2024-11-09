import logging

import io
from celery import shared_task, current_task
from django.core.files.storage import default_storage
import openpyxl

logger = logging.getLogger(__name__)


@shared_task()
def restore_i18n_task(path):
    content = default_storage.open(path, 'rb').read()
    excel_file = io.BytesIO(content)
    workbook = openpyxl.load_workbook(excel_file, read_only=True)

    worksheet = workbook.active

    print(worksheet.max_row)

    import time
    for i in range(21):
        time.sleep(1)
        current_task.update_state(state="PROGRESS", meta={"current": i * 5, "total": 100})
    logger.info(f"Restoring data from file {path}")

    return {"done": True}
