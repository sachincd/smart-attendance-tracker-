from flask import Flask
from flask_cors import CORS
from .database import init_db, close_db
from .routes import api

def create_app():
    app = Flask(__name__)
    CORS(app) # Enable CORS for all routes

    app.register_blueprint(api, url_prefix='/api')

    @app.teardown_appcontext
    def teardown_db(exception):
        close_db(exception)
        
    return app

if __name__ == '__main__':
    app = create_app()
    # Initialize DB on start if needed (or run manually)
    with app.app_context():
        try:
            init_db()
            from .models import create_user
            # Create default admin if not exists
            create_user("admin@school.com", "admin123", "Admin User", "admin")
            print("Admin user created/verified.")
        except Exception as e:
            print(f"DB Init/Startup Warning: {e}")

    app.run(debug=True, port=5000)
