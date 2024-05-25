python manage.py collectstatic --noinput
python manage.py compilemessages

python manage.py migrate

gunicorn --chdir /app --config gunicorn-cfg.py config.wsgi
