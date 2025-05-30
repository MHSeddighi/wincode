import io
import logging
import re

import jdatetime
import openpyxl
from celery import current_task, shared_task
from django.core.files.storage import default_storage
from django.utils import timezone
from django.utils.timezone import make_aware
from django.utils import timezone

from extra_settings.models import Setting

from apps.international.models import I18nPrefix

logger = logging.getLogger(__name__)

num_pattern = re.compile(r"^\d+$")


def parse_date(date_str):
    try:
        dt = jdatetime.datetime.strptime(date_str, "%Y/%m/%d")
        dt = dt.replace(hour=0, minute=0, second=0, microsecond=0)
        return dt.togregorian()
    except Exception:
        return jdatetime.datetime.now().togregorian()


@shared_task()
def restore_i18n_task(path):
    logger.info(f"Restoring data from file {path}")

    content = default_storage.open(path, "rb").read()
    excel_file = io.BytesIO(content)
    workbook = openpyxl.load_workbook(excel_file, read_only=True)

    worksheet = workbook.active

    row_count = worksheet.max_row

    I18nPrefix.objects.all().delete()

    prefixes = []
    zone = "zone 1"
    for id, row in enumerate(worksheet.iter_rows(values_only=True)):
        if row[0] and row[0].lower().startswith("updated"):
            updated = row[1].replace("_", "/")
            gregorian_updated = parse_date(updated)
            gregorian_updated = timezone.make_aware(gregorian_updated)
            setting_obj = Setting.objects.update_or_create(
                name="INTERNATIONAL_UPDATED_AT",
                value_type=Setting.TYPE_DATETIME,
                value_datetime=gregorian_updated,
            )

        if row[0] and row[0].lower().startswith("zone"):
            zone = row[0].lower()

        if (
            not row[1]
            or not num_pattern.match(str(row[1]))
            or not row[2]
            or not num_pattern.match(str(row[2]))
        ):
            continue

        row = [e if e != "-" else None for e in row]

        prefixes.append(
            I18nPrefix(
                zone=zone,
                code=row[2],
                region=row[1],
                country=row[0],
                location=row[7],
                operator=row[8],
                type=row[5],
                sub_type=row[6],
                range_min=int(row[3]) if row[3] else None,
                range_max=int(row[4]) if row[4] else None,
                description=row[12] or "",
                updated_at=make_aware(parse_date(row[9])),
                reference_number=row[10],
                document_number=row[11],
            )
        )

        if id % 400 == 399:
            I18nPrefix.objects.bulk_create(prefixes)
            current_task.update_state(
                state="PROGRESS", meta={"current": int(100 * (id + 1) / row_count)}
            )
            prefixes = []

    return {"done": True}
