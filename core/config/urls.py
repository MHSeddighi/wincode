from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path, re_path

from config.views import handle404, schema_view, celery_state

admin.site.site_title = "پنل مدیر کل سامانه جامع پیش شماره های ارتباطی"
admin.site.site_header = "پنل مدیریتی"
admin.site.index_title = "مدیریت سامانه"

handler404 = handle404

apipatterns = [
    path("auth/", include("apps.myauth.urls")),
    path("documents", include("apps.documents.urls")),
    path("prefixes", include("apps.prefixes.urls")),
    path("international", include("apps.international.urls")),
    path("state", celery_state),
]

adminpatterns = [
    re_path(
        r"^swagger/$",
        schema_view.with_ui("swagger", cache_timeout=0),
        name="schema-swagger-ui",
    ),
    re_path(
        r"^redoc/$", schema_view.with_ui("redoc", cache_timeout=0), name="schema-redoc"
    ),
    path("", admin.site.urls),
]

urlpatterns = [
    path("admin/", include(adminpatterns)),
    path("api/", include(apipatterns)),
    path("mgnt/", include("apps.management.urls")),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
