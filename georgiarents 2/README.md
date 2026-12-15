# Georgia Rents

სრულფასოვანი გაქირავების პლატფორმა მონაცემთა ბაზით და ადმინ პანელით.

## გაშვება

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

- საიტი: http://127.0.0.1:8000/
- ადმინ პანელი: http://127.0.0.1:8000/admin/

## Render-ზე

1. Root Directory: `georgiarents` (თუ ფოლდერშია)
2. Build: `pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate`
3. Start: `gunicorn config.wsgi:application`
