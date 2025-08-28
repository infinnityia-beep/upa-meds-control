from src.supabase_client import get_supabase_client

def get_sectors():
    supabase = get_supabase_client()
    response = supabase.from_("sectors").select("*").execute()
    return response.data

def create_sector(sector_data):
    supabase = get_supabase_client()
    response = supabase.from_("sectors").insert(sector_data).execute()
    return response.data


