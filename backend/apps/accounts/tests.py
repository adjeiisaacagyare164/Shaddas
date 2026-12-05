from django.urls import reverse
from rest_framework.test import APITestCase

from .models import User


class OwnerAuthorizationTests(APITestCase):
    def setUp(self):
        self.customer = User.objects.create_user(
            email='customer@example.com',
            password='Customer-password-123!',
            name='Customer',
            role='customer',
        )
        self.owner = User.objects.create_user(
            email='owner@example.com',
            password='Owner-password-123!',
            name='Owner',
            role='owner',
        )
        self.admin = User.objects.create_user(
            email='admin@example.com',
            password='Admin-password-123!',
            name='Admin',
            role='admin',
        )
        self.owner_stats_url = '/api/products/owner/dashboard/stats/'

    def test_customer_cannot_obtain_owner_login_tokens(self):
        response = self.client.post(
            reverse('auth-login'),
            {'email': self.customer.email, 'password': 'Customer-password-123!'},
        )

        self.assertEqual(response.status_code, 403)

    def test_customer_cannot_access_owner_endpoints(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.get(self.owner_stats_url)

        self.assertEqual(response.status_code, 403)

    def test_owner_and_admin_can_access_owner_endpoints(self):
        for user in (self.owner, self.admin):
            with self.subTest(role=user.role):
                self.client.force_authenticate(user=user)

                response = self.client.get(self.owner_stats_url)

                self.assertEqual(response.status_code, 200)

    def test_owner_and_admin_can_login(self):
        for user, password in (
            (self.owner, 'Owner-password-123!'),
            (self.admin, 'Admin-password-123!'),
        ):
            with self.subTest(role=user.role):
                response = self.client.post(
                    reverse('auth-login'),
                    {'email': user.email, 'password': password},
                )

                self.assertEqual(response.status_code, 200)
                self.assertIn('access', response.data['tokens'])
