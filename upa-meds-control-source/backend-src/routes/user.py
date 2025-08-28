from flask import Blueprint, jsonify, request
from src.supabase_models.user import get_users as get_supabase_users, create_user as create_supabase_user

user_bp = Blueprint("user", __name__)

@user_bp.route("/users", methods=["GET"])
def get_users():
    users = get_supabase_users()
    return jsonify(users)

@user_bp.route("/users", methods=["POST"])
def create_user():
    data = request.json
    new_user = create_supabase_user(data)
    return jsonify(new_user), 201

# Note: Supabase client does not have direct get_or_404, update, delete by ID like SQLAlchemy.
# These operations would require more specific Supabase queries (e.g., .eq("id", user_id)).
# For simplicity in this example, only GET all and POST are directly mapped.
# Full CRUD would require more detailed Supabase query building.

@user_bp.route("/users/<string:user_id>", methods=["GET"])
def get_user(user_id):
    # This is a simplified example. In a real app, you'd query Supabase by ID.
    # For now, it will return all users and expect client-side filtering or a more specific Supabase query.
    users = get_supabase_users()
    user = next((u for u in users if str(u.get("id")) == user_id), None)
    if user:
        return jsonify(user)
    return jsonify({"message": "User not found"}), 404

@user_bp.route("/users/<string:user_id>", methods=["PUT"])
def update_user(user_id):
    # This operation is not directly mapped for simplicity.
    # Supabase update requires .eq("id", user_id).update(data)
    return jsonify({"message": "Update operation not implemented for Supabase directly via this route"}), 501

@user_bp.route("/users/<string:user_id>", methods=["DELETE"])
def delete_user(user_id):
    # This operation is not directly mapped for simplicity.
    # Supabase delete requires .eq("id", user_id).delete()
    return jsonify({"message": "Delete operation not implemented for Supabase directly via this route"}), 501


