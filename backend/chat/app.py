import json
import boto3
import os

# bedrock = boto3.client("bedrock-runtime")

def lambda_handler(event, context):
    print("Received event:", json.dumps(event))
    
    body = json.loads(event.get("body", "{}"))
    question = body.get("question", "")
    language = body.get("language", "en")
    
    # Mock response
    answer = f"This is a mock answer for your question: '{question}' in language '{language}'."
    
    # TODO: Integrate Bedrock here
    
    return {
        "statusCode": 200,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
        },
        "body": json.dumps({ "answer": answer })
    }
