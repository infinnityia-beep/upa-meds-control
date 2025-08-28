from flask import Blueprint, request, jsonify
from src.supabase_client import get_supabase_client
from datetime import datetime

request_bp = Blueprint("request", __name__)

@request_bp.route("/requests", methods=["GET"])
@request_bp.route("/requests/<int:request_id>", methods=["GET"])
def get_request(request_id=None):
    supabase = get_supabase_client()
    if request_id:
        response = supabase.from_("requests").select("*").eq("id", request_id).single().execute()
        if response.data:
            return jsonify(response.data)
        return jsonify({"message": "Request not found"}), 404
    else:
        response = supabase.from_("requests").select("*").order("requested_at", desc=True).execute()
        return jsonify(response.data)

@request_bp.route("/requests", methods=["POST"])
def create_request():
    data = request.get_json()
    supabase = get_so_supabase_client()
    data["status"] = data.get("status", "Pendente")
    response = supabase.from_("requests").insert(data).execute()
    return jsonify(response.data), 201

@request_bp.route("/requests/<int:request_id>/approve", methods=["PUT"])
def approve_request(request_id):
    data = request.get_json()
    supabase = get_supabase_client()
    update_data = {"status": "Aprovado", "_by": data.get("approved_by")}
    response = supabase.from_("requests").update(update_data).eq("id", request_id).execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Request not found or no changes made"}), 403

@request_bp.route("/requests/<int:request_id>/fulfill", methods=["PUT"])
def fulfill_request(request_id):
    supabase = get_supabase_client()
    update_data = {"status": "Atendido", "fulfilled_at": datetime.utcnow().isoformat()}
    response = supabase.from_("requests").update(update_data).eq("id", request_id).execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Request not found or no changes made"}), 404

@request_bp.route("/requests/<int:request_id>/reject", methods=["PUT"])
def reject_request(request_id):
    supabase = get_supabase_client()
    update_data = {"status": "Rejeitado"}
    response = supabase.from_("requests").update(update_data).eq("id", request_id).execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({"message": "Request not found or no changes made"}), 404

@request_bp.route("/requests/pending", methods=["GET"])
def get_pending_requests():
    supabase = get_supabase_client()
    response = supabase.from_("requests").select("*").eq("status", "Pendente").execute()
    return jsonify(response.data)


