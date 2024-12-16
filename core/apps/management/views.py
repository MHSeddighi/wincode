from django.shortcuts import render
from django.views import View

from apps.management.tasks import create_restore_file


class DumpDataView(View):
    def get(self, request, *args, **kwargs):
        async_state = create_restore_file.delay()

        state = {"trackingId": async_state.task_id}
        return render(request, "waiting_todownload.html", state)
