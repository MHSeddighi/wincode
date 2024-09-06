import os

from django.core.files import File
from django.core.management.base import BaseCommand
from tqdm import tqdm

from apps.documents.models import Document


class Command(BaseCommand):
    help = "Matching lost pdfs with existing documents."

    def add_arguments(self, parser):
        parser.add_argument("files_directory")

    def handle(self, *args, **options):
        files_directory = options["files_directory"]
        files = os.listdir(files_directory)
        for file in tqdm(files):
            filename = os.path.splitext(file)[0]
            number = int(filename)
            document = Document.objects.filter(number=number).first()
            if document:
                with open(os.path.join(files_directory, file), "rb") as f:
                    document.signed_file = File(f, name=file)
                    document.save()
            else:
                self.stderr.write(f"Document with number {number} not found.")
        self.stdout.write("Matching completed.")
