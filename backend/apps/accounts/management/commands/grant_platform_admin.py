from django.core.management.base import BaseCommand, CommandError

from apps.accounts.models import User


class Command(BaseCommand):
    help = 'Create or update a platform administrator account'

    def add_arguments(self, parser):
        parser.add_argument('--email', required=True)
        parser.add_argument('--password', required=True)
        parser.add_argument('--name', default='Platform Administrator')

    def handle(self, *args, **options):
        email = options['email'].strip().lower()
        password = options['password']
        name = options['name'].strip()

        if not email or not password:
            raise CommandError('Email and password are required.')

        user, created = User.objects.get_or_create(
            email=email,
            defaults={
                'name': name,
                'role': 'admin',
                'is_active': True,
                'is_staff': True,
                'is_superuser': True,
            },
        )

        changed = created
        if not created:
            fields = {
                'name': name,
                'role': 'admin',
                'is_active': True,
                'is_staff': True,
                'is_superuser': True,
            }
            for field, value in fields.items():
                if getattr(user, field) != value:
                    setattr(user, field, value)
                    changed = True

        user.set_password(password)
        user.save()

        action = 'Created' if created else 'Updated'
        self.stdout.write(self.style.SUCCESS(f'{action} platform administrator: {email}'))
