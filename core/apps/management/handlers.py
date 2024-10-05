from django.contrib.admin.models import ADDITION, CHANGE, DELETION, LogEntry
from django.contrib.contenttypes.models import ContentType
from django.core import management
from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver

from .get_request import current_request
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


def handle_logentry(sender, instance, action, user, message=""):
    LogEntry.objects.log_action(
        user_id=user.id,
        content_type_id=ContentType.objects.get_for_model(sender).pk,
        object_id=instance.pk,
        object_repr=str(instance),
        action_flag=action,
        change_message=message,
    )


@receiver(post_save)
def logentry_handler(sender, instance, created, **kwargs):
    if sender == LogEntry:
        return

    if not current_request() or not current_request().user or not current_request().user.id:
        return

    if current_request().path.startswith("/admin"):
        return

    if created:
        handle_logentry(sender, instance, ADDITION, current_request().user)
    else:
        handle_logentry(sender, instance, CHANGE, current_request().user)


@receiver(post_delete)
def logentry_handler(sender, instance, **kwargs):
    if sender == LogEntry:
        return

    if not current_request() or not current_request().user or not current_request().user.id:
        return

    if current_request().path.startswith("/admin"):
        return

    handle_logentry(sender, instance, DELETION, current_request().user)
