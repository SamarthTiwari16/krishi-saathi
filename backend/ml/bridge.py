import sys
import json
import base64
import os
import tempfile
from predict_enhanced import AdvancedDiseasePredictor

# Suppress TensorFlow logs
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'

def main():
    try:
        # Read input from stdin
        input_data = sys.stdin.read()
        if not input_data:
            print(json.dumps({"error": "No input data provided"}))
            return

        # Parse JSON input
        event = json.loads(input_data)
        body = json.loads(event.get("body", "{}"))
        image_data = body.get("image", "")
        
        if not image_data:
            print(json.dumps({"statusCode": 400, "body": json.dumps({"error": "No image data provided"})}))
            return

        # Save base64 image to temp file
        img_bytes = base64.b64decode(image_data)
        with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as temp_file:
            temp_file.write(img_bytes)
            temp_file_path = temp_file.name

        try:
            # Initialize predictor
            model_path = os.path.join(os.path.dirname(__file__), 'rice_disease_model_enhanced.h5')
            predictor = AdvancedDiseasePredictor(model_path)
            
            # Get prediction
            result = predictor.predict_with_confidence(temp_file_path)
            
            # Format response for frontend
            response = {
                "statusCode": 200,
                "headers": {
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": "*"
                },
                "body": json.dumps(result)
            }
            
            print(json.dumps(response))
            
        finally:
            # Clean up temp file
            if os.path.exists(temp_file_path):
                os.remove(temp_file_path)
        
    except Exception as e:
        sys.stderr.write(f"Bridge Error: {str(e)}\n")
        print(json.dumps({
            "statusCode": 500,
            "body": json.dumps({"error": str(e)})
        }))

if __name__ == "__main__":
    main()
