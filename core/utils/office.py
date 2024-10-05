import io
from xmlrpc.client import boolean

from docxtpl import DocxTemplate

target_mapping = {
    "شهید مفتح NGN FTTX": "TG2A,B",
    "شهید باهنر NGN FTTX": "TG2A,B",
    "شهید زارعی NGN FTTX": "TG4A,B",
    "پیام نور NGN FTTX": "TG4A,B",
    "شهید خوشقدم NGN FTTX": "TG5A,B",
    "قندی NGN FTTX": "TG5A,B",
    "دانشگاه NGN FTTX": "TG6A,B",
    "قدس NGN FTTX": "TG8A,B",
    "نصرالهی NGN FTTX": "TG8A,B",
}


def generate_record(data):
    to_render = {
        "target": target_mapping.get(data["center_name"], data["center_name"]),
        "scpc2": data["city"] if data["scpc"] == "SC1,2" else data["scpc"],
        "full_code": f"{data['region'] or ''}{data['code'] or ''}",
        **data,
    }

    return {k: v if v else "-" for k, v in to_render.items()}


def generate_document_file(document_data):
    context = {"document": document_data}

    context["call_center"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["center_type"] == "CALL CENTER"
    ]
    context["new_prefixes"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["matched_status"] == "new_prefix" and not
           prefix["center_type"] in ["CALL CENTER", "MOBILE", "MVNO", "FCP", "SERVCO", "IN"]
    ]
    context["length_fixes"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["matched_status"] == "length_fix"
    ]
    context["operator_changes"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["matched_status"] == "operator_change"
    ]
    context["mobile"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["center_type"] == "MOBILE"
    ]
    context["MVNO"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["center_type"] == "MVNO"
    ]
    context["FCP"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["center_type"] == "FCP"
    ]
    context["SERVCO"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["center_type"] == "SERVCO"
    ]
    context["IN"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["center_type"] == "IN"
    ]
    context["new_prefixes_virtual"] = [
        generate_record(prefix)
        for prefix in document_data["prefixes"]
        if prefix["matched_status"] == "new_prefix"
        and prefix.get("matched_parent", None)
    ]
    context["deleted_prefixes"] = [
        generate_record(prefix)
        for prefix in document_data["deleted_prefixes"]
    ]

    doc = DocxTemplate("template.docx")
    doc.render(context)
    buffer = io.BytesIO()
    doc.save(buffer)
    buffer.seek(0)
    return buffer
