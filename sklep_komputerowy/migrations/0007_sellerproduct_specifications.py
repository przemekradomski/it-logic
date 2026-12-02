from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [('sklep_komputerowy', '0006_sellerproduct_description')]

    operations = [
        migrations.AddField(
            model_name='sellerproduct',
            name='specifications',
            field=models.JSONField(blank=True, default=list),
        ),
    ]
