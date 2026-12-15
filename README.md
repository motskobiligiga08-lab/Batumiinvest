# Georgia Rents

ქართული, მობილურზე მორგებული უძრავი ქონების გაქირავების პლატფორმა Django-ზე.

**მხოლოდ გაქირავება** — ყიდვა და ინვესტიციის ფუნქციები ამოღებულია.

შეიცავს:
- საძიებო ფილტრებს (ლოკაცია, ტიპი, საძინებლები, ტეგები)
- სორტირებას ფასით
- რჩეულებს
- მუქ რეჟიმს
- ბიუჯეტის კალკულატორს
- WhatsApp კონტაქტს

## გაშვება ლოკალურად

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py runserver
```

ბრაუზერში გახსენი: http://127.0.0.1:8000/

## Render-ზე დეპლოი

1. GitHub რეპოში ატვირთე ეს კოდი
2. Render-ზე დააკავშირე რეპო
3. Environment variables:
   - `DJANGO_SECRET_KEY` — ძლიერი საიდუმლო გასაღები
   - `DEBUG` = `False`
4. Build command: `pip install -r requirements.txt && python manage.py collectstatic --noinput`
5. Start command: `gunicorn config.wsgi:application` (ან Django-ს default)

დომენი: georgiarents.ge

## ფაილების სტრუქტურა

- `config/` — Django პარამეტრები და URL-ები
- `properties/views.py` — განცხადებების მონაცემები
- `templates/properties/home.html` — მთავარი გვერდი
- `static/css/site.css` — სტილები
- `static/js/site.js` — ფილტრები, რჩეულები, კალკულატორი

## რა უნდა შეიცვალოს გამოქვეყნებამდე

1. `properties/views.py` — რეალური განცხადებები და ფოტოები
2. WhatsApp ნომერი (ახლა დემოა)
3. Telegram ბმული
4. `SECRET_KEY` და `DEBUG=False` პროდაქშენზე
