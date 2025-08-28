from flask import Blueprint, request, jsonify
from src.supabase_client import get_supabase_client
from datetime import datetime

sector_bp = Blueprint("sector", __name__)

@sector_bp.route("/sectors", methods=["GET"])
def get_sectors():
    supabase = get_supabase_client()
    response = supabase.from_("sectors").select("*").execute()
    return jsonify(response.data)

@sector_bp.route("/sectors/<int:sector_id>", methods=["GET"])
def get_sector(sector_id):
    supabase = get_supabase_client()
    response = supabase.from_("sectors").select("*").eq("id", sector_id).single().execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Sector not found"}), 404

@sector_bp.route("/sectors", methods=["POST"])
def create_sector():
    data = request.get_json()
    supabase = get_supabase_client()
    response = supabase.from_("sectors").insert(data).execute()
    return jsonify(response.data), 201

@sector_bp.route("/sectors/<int:sector_id>", methods=["PUT"])
def update_sector(sector_id):
    data = request.get_json()
    supabase = get_supabase_client()
    response = supabase.from_("sectors").update(data).eq("id", sector_id).execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Sector not found or no changes made"}), 404

@sector_bp.route("/sectors/<int:sector_id>", methods=["DELETE"])
def delete_sector(sector_id):
    supabase = get_supabase_client()
    response = supabase.from_("sectors").delete().eq("id", sector_id).execute()
    if response.data:
        return "", 204
    return jsonify({"message": "Sector not found"}), 404

@sector_bp.route("/sectors/active", methods=["GET"])
def get_active_sectors():
    supabase = get_supabase_client()
    # Assuming 'current_patients' column exists and indicates activity
    response = supabase.from_("sectors").select("*").gt("current_patients", 0).execute()
    return jsonify(response.data)


