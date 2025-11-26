from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os
import json

# Add the current directory and ml directory to the python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ml'))

from ml.soil import lambda_handler as soil_handler
from ml.predict_enhanced import AdvancedDiseasePredictor
from weather.app import lambda_handler as weather_handler
from ml.recommendation import lambda_handler as crop_recommendation_handler
import base64
import tempfile

# Initialize Leaf Disease Predictor
LEAF_MODEL_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ml', 'rice_disease_model_enhanced.h5')
leaf_predictor = None
try:
    leaf_predictor = AdvancedDiseasePredictor(LEAF_MODEL_PATH)
    print("Leaf Disease Model loaded successfully")
except Exception as e:
    print(f"Failed to load Leaf Disease Model: {e}")

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

@app.route('/api/soil-analyze', methods=['POST'])
def soil_analyze():
    try:
        # Construct event object similar to AWS Lambda
        event = {
            "body": json.dumps(request.json)
        }
        context = {}

        # Call the lambda handler
        response = soil_handler(event, context)

        # Parse the response from lambda handler
        if isinstance(response, dict) and "body" in response:
             return jsonify(json.loads(response["body"])), response.get("statusCode", 200)
        else:
            return jsonify(response), 200

    except Exception as e:
        print(f"Error processing request: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/leaf-analyze', methods=['POST'])
def leaf_analyze():
    if not leaf_predictor:
        return jsonify({"error": "Model not loaded"}), 503
        
    try:
        data = request.json
        image_data = data.get('image', '')
        
        if not image_data:
            return jsonify({"error": "No image data provided"}), 400
            
        # Handle base64 header if present
        if ',' in image_data:
            image_data = image_data.split(',')[1]
            
        # Save base64 image to temp file
        img_bytes = base64.b64decode(image_data)
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as temp_file:
            temp_file.write(img_bytes)
            temp_file_path = temp_file.name
            
        try:
            # Get prediction
            result = leaf_predictor.predict_with_confidence(temp_file_path)
            return jsonify(result), 200
            
        finally:
            # Clean up temp file
            if os.path.exists(temp_file_path):
                os.remove(temp_file_path)

    except Exception as e:
        print(f"Error processing leaf request: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/weather', methods=['GET'])
def weather():
    try:
        # Construct event object
        event = {
            "queryStringParameters": request.args
        }
        context = {}

        # Call the lambda handler
        response = weather_handler(event, context)

        # Parse the response
        if isinstance(response, dict) and "body" in response:
             return jsonify(json.loads(response["body"])), response.get("statusCode", 200)
        else:
            return jsonify(response), 200

    except Exception as e:
        print(f"Error processing weather request: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/crop-recommendation', methods=['POST'])
def crop_recommendation():
    try:
        # Construct event object
        event = {
            "body": json.dumps(request.json)
        }
        context = {}

        # Call the lambda handler
        response = crop_recommendation_handler(event, context)

        # Parse the response
        if isinstance(response, dict) and "body" in response:
             return jsonify(json.loads(response["body"])), response.get("statusCode", 200)
        else:
            return jsonify(response), 200

    except Exception as e:
        print(f"Error processing crop recommendation request: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("Starting Flask server on http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
