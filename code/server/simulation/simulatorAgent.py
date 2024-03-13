import requests

# def call_api_endpoint():
#     url = 'http://localhost:8080/api/guests'
    
#     try:
#         response = requests.get(url)
#         response.raise_for_status()  # Raise an exception for HTTP errors (status codes >= 400)
        
#         # Parse the JSON response
#         json_data = response.json()
        
#         # Process the JSON data
#         # For example, print it
#         print("JSON data:", json_data)
        
#     except requests.exceptions.RequestException as e:
#         print("Error calling API:", e)

# call_api_endpoint()

def count_rows_in_json():
    url = 'http://localhost:8080/api/guests'
    
    try:
        response = requests.get(url)
        response.raise_for_status()  # Raise an exception for HTTP errors (status codes >= 400)
        
        # Parse the JSON response
        json_data = response.json()
        
        # Check if the JSON data is a list or array
        if isinstance(json_data, list):
            num_rows = len(json_data)
            print("Number of rows:", num_rows)
        else:
            print("JSON data is not a list or array")
        
    except requests.exceptions.RequestException as e:
        print("Error calling API:", e)

count_rows_in_json()