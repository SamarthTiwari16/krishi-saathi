import json
import requests
import os

def lambda_handler(event, context):
    params = event.get("queryStringParameters", {}) or {}
    location = params.get("location", "Wardha")
    
    api_key = "c8e36431d130992bde6cfb4403ceb585"
    base_url = "https://api.openweathermap.org/data/2.5/weather"
    
    try:
        url = f"{base_url}?q={location}&appid={api_key}&units=metric"
        response = requests.get(url)
        data = response.json()
        
        if response.status_code != 200:
             return {
                "statusCode": response.status_code,
                "headers": {
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": "*"
                },
                "body": json.dumps({"error": data.get("message", "Failed to fetch weather")})
            }

        # Map API response to our format
        # Current weather API doesn't give rain probability (POP), so we infer or default
        rain_prob = 0
        if "rain" in data:
            rain_prob = 100
            
        weather_data = {
            "temp": round(data["main"]["temp"]),
            "condition": data["weather"][0]["main"],
            "rainProbability": rain_prob, 
            "humidity": data["main"]["humidity"],
            "windSpeed": data["wind"]["speed"],
            "location": data["name"],
            "alerts": []
        }
        
        # Simple logic for alerts
        if weather_data["temp"] > 35:
            weather_data["alerts"].append("Heat Alert: High temperatures expected.")
        if "rain" in data:
             weather_data["alerts"].append("Rain Alert: Rainfall detected.")
        
        return {
            "statusCode": 200,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            },
            "body": json.dumps(weather_data)
        }
        
    except Exception as e:
        print(f"Weather API Error: {e}")
        return {
            "statusCode": 500,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            },
            "body": json.dumps({"error": str(e)})
        }
