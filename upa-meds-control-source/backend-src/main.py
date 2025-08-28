import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask, send_from_directory
from flask_cors import CORS
from src.supabase_client import get_supabase_client, get_supabase_admin_client

# Importar rotas
from src.routes.user import user_bp
from src.routes.medication import medication_bp
from src.routes.sector import sector_bp
from src.routes.dispensation import dispensation_bp
from src.routes.transfer import transfer_bp
from src.routes.request import request_bp
from src.routes.dashboard import dashboard_bp

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'

# Habilitar CORS para permitir requisições do frontend
CORS(app)

# Inicializar clientes Supabase
supabase = get_supabase_client()
supabase_admin = get_supabase_admin_client()

# Registrar blueprints
app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(medication_bp, url_prefix='/api')
app.register_blueprint(sector_bp, url_prefix='/api')
app.register_blueprint(dispensation_bp, url_prefix='/api')
app.register_blueprint(transfer_bp, url_prefix='/api')
app.register_blueprint(request_bp, url_prefix='/api')
app.register_blueprint(dashboard_bp, url_prefix='/api')

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
            return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)