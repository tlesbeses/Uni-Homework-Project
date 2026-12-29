from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("authentication", "0007_user_terms_accepted_at_user_terms_version")]

    operations = [
        migrations.AddField(
            model_name="user",
            name="student_number",
            field=models.CharField(blank=True, max_length=32, null=True, unique=True),
        ),
    ]
