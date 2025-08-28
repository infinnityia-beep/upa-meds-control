from flask import Blueprint, request, jsonify
from src.supabase_client import get_supabase_client
from datetime import datetime, date

dispensation_bp = Blueprint("dispensation", __name__)

@dispensation_bp.route("/dispensations", methods=["GET"])
def get_dispensations():
    supabase = get_supabase_client()
    response = supabase.from_("dispensations").select("*").order("dispensed_at", desc=True).execute()
    return jsonify(response.data)

@dispensation_bp.route("/dispensations/<int:dispensation_id>", methods=["GET"])
def get_dispensation(dispensation_id):
    supabase = get_supabase_client()
    response = supabase.from_("dispensations").select("*").eq("id", dispensation_id).single().execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Dispensation not found"}), 404

@dispensation_bp.route("/dispensations", methods=["POST"])
def create_dispensation():
    data = request.get_json()
    supabase = get_supabase_client()
    
    # Verificar estoque suficiente (requer consulta ao Supabase)
    medication_response = supabase.from_("medications").select("quantity").eq("id", data["medication_id"]).single().execute()
    if not medication_response.data or medication_response.data["quantity"] < data["quantity"]:
        return jsonify({"error": "Estoque insuficiente"}), 400
    
    # Atualizar estoque (requer atualização no Supabase)
    updated_quantity = medication_response.data["quantity"] - data["quantity"]
    supabase.from_("medications").update({"quantity": updated_quantity}).eq("id", data["medication_id"]).execute()
    
    response = supabase.from_("dispensations").insert(data).execute()
    return jsonify(response.data), 201

@dispensation_bp.route("/dispensations/today", methods=["GET"])
def get_today_dispensations():
    supabase = get_supabase_client()
    today_str = datetime.now().strftime("%Y-%m-%d")
    response = supabase.from_("dispensations").select("*").gte("dispensed_at", today_str).execute()
    return jsonify(response.data)

@dispensation_bp.route("/dispensations/stats", methods=["GET"])
def get_dispensation_stats():
    supabase = get_supabase_client()
    today_str = datetime.now().strftime("%Y-%m-%d")
    
    # Total dispensado hoje
    today_dispensations_response = supabase.from_("dispensations").select("*").gte("dispensed_at", today_str).execute()
    today_count = len(today_dispensations_response.data)
    
    # Total de medicamentos dispensados hoje
    today_quantity = sum(d["quantity"] for d in today_dispensations_response.data)
    
    return jsonify({
        "today_dispensations": today_count,
        "today_quantity": today_quantity
    })


