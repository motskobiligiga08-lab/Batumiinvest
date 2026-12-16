from django.db import migrations

def add_samples(apps, schema_editor):
    Property = apps.get_model('properties', 'Property')
    samples = [
        {"title": "თანამედროვე ბინა ზღვის ხედით", "property_type": "apartment", "district": "ბათუმი, ძველი ბულვარი", "area": 72, "rooms": "2", "floor": "7/15", "price": 550, "description": "ახალი რემონტი, სრული ავეჯი და ტექნიკა. ზღვის ხედი.", "image": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"},
        {"title": "ვილა აუზით", "property_type": "house", "district": "ქობულეთი", "area": 220, "rooms": "5", "floor": "2", "price": 1800, "description": "კერძო ვილა დიდი ეზოთი და აუზით.", "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"},
        {"title": "სტუდიო ცენტრში", "property_type": "apartment", "district": "თბილისი, ვერა", "area": 38, "rooms": "1", "floor": "4/8", "price": 320, "description": "კომფორტული სტუდიო ახალგაზრდებისთვის.", "image": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"},
        {"title": "სამოთახიანი ბინა", "property_type": "apartment", "district": "ბათუმი, ახალი ბულვარი", "area": 95, "rooms": "3", "floor": "10/18", "price": 700, "description": "ფართო ბინა კარგი ხედით.", "image": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"},
        {"title": "კომერციული ფართი", "property_type": "commercial", "district": "ბათუმი, ცენტრი", "area": 120, "rooms": "ოფისი", "floor": "1", "price": 900, "description": "იდეალური კაფის ან ოფისისთვის.", "image": "https://images.unsplash.com/photo-1497366216548-37526070297c"},
        {"title": "ოროთახიანი ბინა ზღვასთან", "property_type": "apartment", "district": "ბათუმი, ბულვარი", "area": 58, "rooms": "2", "floor": "5/12", "price": 480, "description": "ზღვის პირას, სრული ავეჯით.", "image": "https://images.unsplash.com/photo-1484154218962-a197022b5858"},
    ]
    for data in samples:
        Property.objects.get_or_create(title=data["title"], defaults={**data, "is_active": True})

class Migration(migrations.Migration):
    dependencies = [('properties', '0001_initial')]
    operations = [migrations.RunPython(add_samples)]
