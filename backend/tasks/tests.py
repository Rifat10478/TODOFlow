import io

from django.contrib.auth.models import User
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase
from PIL import Image
from rest_framework.test import APIClient


def png_bytes():
    buf = io.BytesIO()
    Image.new("RGB", (8, 8), color=(79, 70, 229)).save(buf, format="PNG")
    return buf.getvalue()


class TaskAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.alice = User.objects.create_user("alice", password="secret123")
        self.bob = User.objects.create_user("bob", password="secret123")
        self.alice_client = APIClient()
        self.alice_client.force_authenticate(self.alice)

    def token(self, username):
        r = self.client.post("/api/auth/login/", {"username": username, "password": "secret123"}, format="json")
        return r.data["access"]

    def test_register_and_login(self):
        r = self.client.post("/api/auth/register/", {"username": "carol", "email": "c@x.com", "password": "secret123"}, format="json")
        self.assertEqual(r.status_code, 201)
        self.assertIn("access", r.data)
        r = self.client.post("/api/auth/login/", {"username": "carol", "password": "secret123"}, format="json")
        self.assertEqual(r.status_code, 200)

    def test_requires_auth(self):
        self.assertEqual(self.client.get("/api/tasks/").status_code, 401)

    def test_crud_complete_search_filter(self):
        r = self.alice_client.post("/api/tasks/", {"title": "Learn Django", "priority": "HIGH"}, format="json")
        self.assertEqual(r.status_code, 201)
        task_id = r.data["id"]
        self.assertFalse(r.data["status"])

        self.alice_client.post("/api/tasks/", {"title": "Buy milk"}, format="json")

        # complete via PATCH
        r = self.alice_client.patch(f"/api/tasks/{task_id}/", {"status": True}, format="json")
        self.assertTrue(r.data["status"])

        # filters + search
        done = self.alice_client.get("/api/tasks/?status=completed").data
        self.assertEqual([t["id"] for t in done], [task_id])
        found = self.alice_client.get("/api/tasks/?search=milk").data
        self.assertEqual(len(found), 1)

        # undo + delete
        self.alice_client.patch(f"/api/tasks/{task_id}/", {"status": False}, format="json")
        self.assertEqual(self.alice_client.delete(f"/api/tasks/{task_id}/").status_code, 204)
        self.assertEqual(len(self.alice_client.get("/api/tasks/").data), 1)

    def test_avatar_upload_and_me(self):
        me = self.alice_client.get("/api/auth/me/")
        self.assertEqual(me.status_code, 200)
        self.assertIsNone(me.data["avatar"])

        upload = SimpleUploadedFile("avatar.png", png_bytes(), content_type="image/png")
        r = self.alice_client.patch("/api/auth/me/", {"avatar": upload}, format="multipart")
        self.assertEqual(r.status_code, 200)
        self.assertIn("/media/avatars/", r.data["avatar"])

        again = self.alice_client.get("/api/auth/me/")
        self.assertIn("/media/avatars/", again.data["avatar"])

    def test_users_cannot_access_each_others_tasks(self):
        r = self.alice_client.post("/api/tasks/", {"title": "Alice only"}, format="json")
        task_id = r.data["id"]
        bob = APIClient()
        bob.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token('bob')}")
        self.assertEqual(bob.get("/api/tasks/").data, [])
        self.assertEqual(bob.get(f"/api/tasks/{task_id}/").status_code, 404)
        self.assertEqual(bob.delete(f"/api/tasks/{task_id}/").status_code, 404)
