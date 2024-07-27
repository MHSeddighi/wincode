from django.core import management
from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import LoadDataRecord


@receiver(post_save, sender=LoadDataRecord)
def my_handler(sender, instance, **kwargs):
    if not instance.status == LoadDataRecord.Status.PENDING:
        return

    try:
        management.call_command("loaddata", instance.file.path, exclude=["management"])
        instance.status = LoadDataRecord.Status.SUCCESS
    except management.CommandError as e:
        instance.status = LoadDataRecord.Status.FAILURE
        instance.log = str(e)

    instance.save()
