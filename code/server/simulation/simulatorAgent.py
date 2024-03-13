import requests

def call_api_endpoint():
    url = 'https://example.com/api/endpoint'
    
    try:
        response = requests.get(url)
        response.raise_for_status()  # Raise an exception for HTTP errors (status codes >= 400)
        
        # Parse the JSON response
        json_data = response.json()
        
        # Process the JSON data
        # For example, print it
        print("JSON data:", json_data)
        
    except requests.exceptions.RequestException as e:
        print("Error calling API:", e)

call_api_endpoint()
