from src.supabase_client import get_supabase_client

def get_dispensations():
    supabase = get_supabase_client()
    response = supabase.from_("dispensations").select("*").execute()
    return response.data

def create_dispensation(dispensation_data):
    supabase = get_supabase_client()
    response = supabase.from_("dispensations").insert(dispensation_data).execute()
    return response.data


