from src.supabase_client import get_supabase_client

def get_users():
    supabase = get_supabase_client()
    response = supabase.from_("users").select("*").execute()
    return response.data

def create_user(user_data):
    supabase = get_supabase_client()
    response = supabase.from_("users").insert(user_data).execute()
    return response.data


