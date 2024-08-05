from django import forms


class ReadOnlyPasswordHashWidget(forms.Widget):
    template_name = "widgets/read_only_password_hash.html"
    read_only = True

    def id_for_label(self, id_):
        return None
