from src.supabase_client import get_supabase_client

def get_medications():
    supabase = get_supabase_client()
    response = supabase.from_("medications").select("*").execute()
    return response.data

def create_medication(medication_data):
    supabase = get_supabase_client()
    response = supabase.from_("medications").insert(medication_data).execute()
    return response.data


