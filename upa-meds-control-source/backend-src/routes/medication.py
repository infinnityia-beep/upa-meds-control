from flask import Blueprint, request, jsonify
from src.supabase_client import get_supabase_client
from datetime import datetime

medication_bp = Blueprint('medication', __name__)

@medication_bp.route('/medications', methods=['GET'])
def get_medications():
    supabase = get_supabase_client()
    response = supabase.from_('medications').select('*').execute()
    return jsonify(response.data)

@medication_bp.route('/medications/<int:medication_id>', methods=['GET'])
def get_medication(medication_id):
    supabase = get_supabase_client()
    response = supabase.from_('medications').select('*').eq('id', medication_id).single().execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({'message': 'Medication not found'}), 404

@medication_bp.route('/medications', methods=['POST'])
def create_medication():
    data = request.get_json()
    supabase = get_supabase_client()
    response = supabase.from_('medications').insert(data).execute()
    return jsonify(response.data), 201

@medication_bp.route('/medications/<int:medication_id>', methods=['PUT'])
def update_medication(medication_id):
    data = request.get_json()
    supabase = get_supabase_client()
    response = supabase.from_('medications').update(data).eq('id', medication_id).execute()
    if response.data:
        return jsonify(response.data)
    return jsonify({'message': 'Medication not found or no changes made'}), 404

@medication_bp.route('/medications/<int:medication_id>', methods=['DELETE'])
def delete_medication(medication_id):
    supabase = get_supabase_client()
    response = supabase.from_('medications').delete().eq('id', medication_id).execute()
    if response.data:
        return '', 204
    return jsonify({'message': 'Medication not found'}), 404

@medication_bp.route('/medications/low-stock', methods=['GET'])
def get_low_stock_medications():
    supabase = get_supabase_client()
    # Assuming 'quantity' and 'minimum_stock' columns exist in Supabase table
    response = supabase.from_('medications').select('*').lte('quantity', 'minimum_stock').execute()
    return jsonify(response.data)


