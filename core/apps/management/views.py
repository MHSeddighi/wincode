from django.shortcuts import render

from django.http import HttpResponse
from django.core import management
from django.views import View
from django.utils import timezone

import jdatetime
import io


class DumpDataView(View):
    
    def get(self, request, *args, **kwargs):
        now = jdatetime.datetime.fromgregorian(datetime=timezone.make_naive(timezone.now()))
        
        output = io.StringIO()
        management.call_command("dumpdata", exclude=["management"], stdout=output)
        output.seek(0)

        response = HttpResponse(output, content_type='application/json')
        response['Content-Disposition'] = f'attachment; filename="wincode-{now.strftime("%Y%m%d%H%M%S")}.json"'
        return response
