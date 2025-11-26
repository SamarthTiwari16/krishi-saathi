import json

def get_crop_recommendations(params):
    # This is a rule-based mock implementation.
    # In a real scenario, this would load a trained ML model (e.g., Random Forest)
    # and predict the best crop based on N, P, K, pH, etc.
    
    n = params.get('N', 0)
    p = params.get('P', 0)
    k = params.get('K', 0)
    ph = params.get('ph', 7.0)
    
    # Simple logic for demonstration
    recommendations = []
    
    if n > 100:
        recommendations.append({"crop": "Cotton", "confidence": 95, "reason": "High Nitrogen content is suitable for Cotton."})
        recommendations.append({"crop": "Sugarcane", "confidence": 85, "reason": "Requires nutrient-rich soil."})
    elif n > 50:
        recommendations.append({"crop": "Rice", "confidence": 90, "reason": "Moderate Nitrogen levels are ideal for Rice."})
        recommendations.append({"crop": "Wheat", "confidence": 80, "reason": "Suitable for Wheat cultivation."})
    else:
        recommendations.append({"crop": "Legumes", "confidence": 92, "reason": "Low Nitrogen? Legumes can fix atmospheric nitrogen."})
        recommendations.append({"crop": "Groundnut", "confidence": 85, "reason": "Good for low nutrient soils."})
        
    # Add generic fallback if list is short
    if len(recommendations) < 3:
        recommendations.append({"crop": "Maize", "confidence": 75, "reason": "Versatile crop for various conditions."})

    return recommendations

def lambda_handler(event, context):
    try:
        body = json.loads(event.get("body", "{}"))
        
        # Extract parameters
        params = {
            "N": float(body.get("N", 0)),
            "P": float(body.get("P", 0)),
            "K": float(body.get("K", 0)),
            "ph": float(body.get("ph", 7.0)),
            "location": body.get("location", "Unknown"),
            "temperature": body.get("temperature"),
            "humidity": body.get("humidity"),
            "rainfall": body.get("rainfall")
        }
        
        recommendations = get_crop_recommendations(params)
        
        # Mock weather data (since we don't have a real weather API key here yet)
        weather_data = {
            "temperature": params.get("temperature") or 28,
            "humidity": params.get("humidity") or 65,
            "rainfall": params.get("rainfall") or 120,
            "description": "Partly Cloudy",
            "icon": "cloud-sun"
        }
        
        result = {
            "success": True,
            "location": params["location"],
            "recommendations": recommendations,
            "weather": weather_data,
            "advice": [
                "Ensure proper drainage.",
                "Test soil moisture before irrigation.",
                "Use organic fertilizers for better long-term health."
            ]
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
        print(f"Error in crop recommendation: {e}")
        return {
            "statusCode": 500,
            "body": json.dumps({"error": str(e), "success": False})
        }
