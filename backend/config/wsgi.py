import os

from django.core.management import call_command
from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
application = get_wsgi_application()

# Auto-create/update SQLite tables on startup (idempotent).
# This makes deploys self-healing: no manual `migrate` step needed
# in the Render Start Command — tables are created if missing.
try:
    call_command("migrate", interactive=False, verbosity=0)
except Exception:
    # Never block boot (e.g. during tests/tooling); migrate errors
    # will still surface on real requests if the DB is broken.
    pass
