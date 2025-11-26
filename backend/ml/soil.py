import json
import base64
import os
import numpy as np
import io
from PIL import Image

# Global variable to cache the model
model = None

def load_model():
    global model
    if model is not None:
        return model
    
    try:
        import tensorflow as tf
        model_path = os.path.join(os.path.dirname(__file__), '../models/soil_model.h5')
        if os.path.exists(model_path):
            print(f"Loading model from {model_path}...")
            model = tf.keras.models.load_model(model_path)
            print("Model loaded successfully.")
        else:
            print(f"Model file not found at {model_path}. Using mock inference.")
            model = "MOCK"
    except Exception as e:
        print(f"Error loading model: {e}. Using mock inference.")
        model = "MOCK"
    
    return model

def preprocess_image(image_data):
    try:
        # Decode base64 image
        if "," in image_data:
            image_data = image_data.split(",")[1]
        
        image_bytes = base64.b64decode(image_data)
        image = Image.open(io.BytesIO(image_bytes))
        
        # Resize to expected input shape (e.g., 224x224) - Adjust based on actual model
        image = image.resize((224, 224))
        
        # Convert to array and normalize
        img_array = np.array(image) / 255.0
        
        # Add batch dimension
        img_array = np.expand_dims(img_array, axis=0)
        
        return img_array
    except Exception as e:
        print(f"Error preprocessing image: {e}")
        raise e

def get_recommendations(soil_type):
    recommendations = {
        "Black Cotton Soil": [
            { "name": "Cotton", "score": 0.95 },
            { "name": "Soybean", "score": 0.88 },
            { "name": "Wheat", "score": 0.75 }
        ],
        "Red Soil": [
            { "name": "Groundnut", "score": 0.92 },
            { "name": "Millets", "score": 0.85 },
            { "name": "Cotton", "score": 0.70 }
        ],
        "Alluvial Soil": [
            { "name": "Rice", "score": 0.96 },
            { "name": "Wheat", "score": 0.90 },
            { "name": "Sugarcane", "score": 0.85 }
        ],
        "Laterite Soil": [
            { "name": "Tea", "score": 0.94 },
            { "name": "Coffee", "score": 0.90 },
            { "name": "Cashew", "score": 0.82 }
        ]
    }
    return recommendations.get(soil_type, [
        { "name": "Wheat", "score": 0.80 },
        { "name": "Rice", "score": 0.75 },
        { "name": "Maize", "score": 0.70 }
    ])

def lambda_handler(event, context):
    try:
        body = json.loads(event.get("body", "{}"))
        image_data = body.get("image", "")
        
        if not image_data:
            return {
                "statusCode": 400,
                "body": json.dumps({"error": "No image data provided"})
            }

        # Load model
        loaded_model = load_model()
        
        result = {}
        
        if loaded_model == "MOCK":
            # Mock logic
            import random
            soil_types = ["Black Cotton Soil", "Red Soil", "Alluvial Soil", "Laterite Soil"]
            predicted_soil = random.choice(soil_types)
            result = {
                "soilType": predicted_soil,
                "fertility": random.choice(["High", "Medium", "Low"]),
                "recommendedCrops": get_recommendations(predicted_soil)
            }
        else:
            # Real inference
            try:
                processed_image = preprocess_image(image_data)
                predictions = loaded_model.predict(processed_image)
                
                # Assuming model outputs probabilities for classes
                # Map index to soil type - ADJUST THIS MAPPING BASED ON YOUR MODEL
                class_names = ["Alluvial Soil", "Black Cotton Soil", "Clay Soil", "Red Soil"] 
                predicted_class_index = np.argmax(predictions[0])
                predicted_soil = class_names[predicted_class_index] if predicted_class_index < len(class_names) else "Unknown"
                
                result = {
                    "soilType": predicted_soil,
                    "fertility": "Calculated based on soil properties", # Placeholder
                    "recommendedCrops": get_recommendations(predicted_soil)
                }
            except Exception as e:
                print(f"Inference error: {e}")
                return {
                    "statusCode": 500,
                    "body": json.dumps({"error": f"Inference failed: {str(e)}"})
                }

        return {
            "statusCode": 200,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            },
            "body": json.dumps(result)
        }

    except Exception as e:
        return {
            "statusCode": 500,
            "body": json.dumps({"error": str(e)})
        }
