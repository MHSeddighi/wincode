python manage.py collectstatic --noinput
python manage.py compilemessages
python manage.py migrate
python manage.py loaddata matchcase
gunicorn --capture-output --enable-stdio-inheritance \
    -b 0.0.0.0:8000 \
    -w 4 \
    --timeout 300 \
    --access-logfile - \
    --log-level info \
    config.wsgi
