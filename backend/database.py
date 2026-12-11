
from supabase import create_client, Client
from config import settings


# Public client
supabase: Client = create_client(
    settings.SUPABASE_URL,
    settings.SUPABASE_PUBLISHABLE_KEY,
)


# Privileged backend client
supabase_admin: Client = create_client(
    settings.SUPABASE_URL,
    settings.SUPABASE_SECRET_KEY.get_secret_value(),
)


def check_database_connection() -> bool:
    try:
        supabase_admin.table("profiles") \
            .select("id") \
            .limit(1) \
            .execute()

        return True

    except Exception as error:
        print("Database connection failed:",
              type(error).__name__)
        return False
