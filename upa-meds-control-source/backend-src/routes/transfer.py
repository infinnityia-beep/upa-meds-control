from flask import Blueprint, request, jsonify
from src.supabase_client import get_supabase_client
from datetime import datetime

transfer_bp = Blueprint("transfer", __name__)

@transfer_bp.route("/transfers", methods=["GET"])
def get_transfers():
    supabase = get_supabase_client()
    response = supabase.from_("transfers").select("*").order("requested_at", desc=True).execute()
    return jsonify(response.data)

@transfer_bp.route("/transfers/<int:transfer_id>", methods=["GET"])
def get_transfer(transfer_id):
    supabase = get_supabase_client()
    response = supabase.from_("transfers").select("*").eq("id", transfer_id).single().execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Transfer not found"}), 404

@transfer_bp.route("/transfers", methods=["POST"])
def create_transfer():
    data = request.get_json()
    supabase = get_supabase_client()
    data["status"] = data.get("status", "Pendente")
    response = supabase.from_("transfers").insert(data).execute()
    return jsonify(response.data), 201

@transfer_bp.route("/transfers/<int:transfer_id>/approve", methods=["PUT"])
def approve_transfer(transfer_id):
    data = request.get_json()
    supabase = get_supabase_client()
    update_data = {"status": "Aprovada", "approved_by": data.get("approved_by")}
    response = supabase.from_("transfers").update(update_data).eq("id", transfer_id).execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Transfer not found or no changes made"}), 404

@transfer_bp.route("/transfers/<int:transfer_id>/complete", methods=["PUT"])
def complete_transfer(transfer_id):
    supabase = get_supabase_client()
    update_data = {"status": "Concluída", "completed_at": datetime.utcnow().isoformat()}
    response = supabase.from_("transfers").update(update_data).eq("id", transfer_id).execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Transfer not found or no changes made"}), 404

@transfer_bp.route("/transfers/<int:transfer_id>/reject", methods=["PUT"])
def reject_transfer(transfer_id):
    supabase = get_supabase_client()
    update_data = {"status": "Rejeitada"}
    response = supabase.from_("transfers").update(update_data).eq("id", transfer_id).execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Transfer not found or no changes made"}), 404

@transfer_bp.route("/transfers/pending", methods=["GET"])
def get_pending_transfers():
    supabase = get_supabase_client()
    response = supabase.from_("transfers").select("*").eq("status", "Pendente").execute()
    return jsonify(response.data)


