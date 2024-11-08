import gzip
import io

import jdatetime
from django.core import management
from django.http import HttpResponse
from django.utils import timezone
from django.views import View


class DumpDataView(View):
    def get(self, request, *args, **kwargs):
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

        response = HttpResponse(output, content_type="application/gzip")
        response["Content-Disposition"] = (
            f'attachment; filename="wincode-{now.strftime("%Y%m%d%H%M%S")}.json.gz"'
        )
        return response
