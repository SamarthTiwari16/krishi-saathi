import json
import uuid
import time
import boto3
import os

# dynamodb = boto3.resource("dynamodb")
# table_name = os.environ.get("TABLE_NAME", "Farmers")
# table = dynamodb.Table(table_name)

def lambda_handler(event, context):
    print("Received event:", json.dumps(event))
    
    # Mock response for now
    body = json.loads(event.get("body", "{}"))
    
    farmer_id = "FARMER#" + str(uuid.uuid4())
    
    # TODO: Uncomment when DynamoDB is ready
    # item = {
    #     "farmerId": farmer_id,
    #     "name": body.get("name"),
    #     "phone": body.get("phone"),
    #     "state": body.get("state"),
    #     "district": body.get("district"),
    #     "village": body.get("village"),
    #     "landSize": body.get("landSize"),
    #     "irrigationType": body.get("irrigationType"),
    #     "mainCrop": body.get("mainCrop"),
    #     "language": body.get("language"),
    #     "createdAt": int(time.time())
    # }
    # table.put_item(Item=item)

    return {
        "statusCode": 200,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
        },
        "body": json.dumps({ "farmerId": farmer_id, "message": "Farmer registered successfully (Mock)" })
    }
