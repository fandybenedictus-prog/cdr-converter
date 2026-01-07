import os
import subprocess
import shutil
from flask import Flask, request, send_file, jsonify
from flask_cors import CORS

app = Flask(__name__, static_folder='static_frontend', static_url_path='/')
CORS(app)

UPLOAD_FOLDER = 'uploads'
CONVERTED_FOLDER = 'converted'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(CONVERTED_FOLDER, exist_ok=True)

@app.route('/')
def serve_frontend():
    return app.send_static_file('index.html')

# Catch-all route to serve index.html for React Router (if used in future)
@app.route('/<path:path>')
def catch_all(path):
    # API and Download routes should be handled by their specific definitions
    # This prevents 'downloads' or 'convert' from being captured here if they don't match
    if path.startswith('download/') or path == 'convert':
        return None # Let other routes handle it
    
    if os.path.exists(os.path.join(app.static_folder, path)):
        return app.send_static_file(path)
    return app.send_static_file('index.html')

def find_inkscape():
    # Check environment variable first
    env_path = os.environ.get('INKSCAPE_PATH')
    if env_path and os.path.isfile(env_path):
        return env_path
    
    # Check system PATH
    path_in_env = shutil.which('inkscape')
    if path_in_env:
        return path_in_env

    # Check common locations
    common_paths = [
        r"C:\Program Files\Inkscape\bin\inkscape.exe",
        r"C:\Program Files\Inkscape\inkscape.exe",
        r"C:\Program Files (x86)\Inkscape\bin\inkscape.exe",
        r"C:\Program Files (x86)\Inkscape\inkscape.exe",
        os.path.expanduser(r"~\AppData\Local\Inkscape\bin\inkscape.exe")
    ]
    
    for path in common_paths:
        if os.path.isfile(path):
            return path
            
    return None

@app.route('/convert', methods=['POST'])
def convert_file():
    inkscape_path = find_inkscape()
    if not inkscape_path:
        return jsonify({
            'error': 'Inkscape not found. Please install Inkscape and ensure it is in your PATH or configured in the app.'
        }), 500

    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    if file:
        filename = file.filename
        filepath = os.path.join(UPLOAD_FOLDER, filename)
        file.save(filepath)
        
        # Determine output formats
        base_name = os.path.splitext(filename)[0]
        pdf_filename = f"{base_name}.pdf"
        jpg_filename = f"{base_name}.jpg"
        pdf_path = os.path.join(CONVERTED_FOLDER, pdf_filename)
        jpg_path = os.path.join(CONVERTED_FOLDER, jpg_filename)
        
        try:
            # Convert to PDF
            subprocess.run([inkscape_path, filepath, '--export-filename', pdf_path], check=True)
            
            # Convert to JPG
            subprocess.run([inkscape_path, filepath, '--export-filename', jpg_path], check=True)
            
            return jsonify({
                'message': 'Conversion successful',
                'pdf_url': f'/download/{pdf_filename}',
                'jpg_url': f'/download/{jpg_filename}'
            })
        except subprocess.CalledProcessError as e:
            return jsonify({'error': 'Conversion failed', 'details': str(e)}), 500
        except FileNotFoundError:
             return jsonify({'error': 'Inkscape executable not found during execution.'}), 500

@app.route('/download/<filename>')
def download_file(filename):
    return send_file(os.path.join(CONVERTED_FOLDER, filename))

if __name__ == '__main__':
    print("Checking for Inkscape...")
    path = find_inkscape()
    if path:
        print(f"Inkscape found at: {path}")
    else:
        print("WARNING: Inkscape NOT found. Conversion will fail.")
        
    app.run(debug=True, port=5000)
