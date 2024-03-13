import requests

def count_rows_in_json(endpoint_url):

    url = endpoint_url
    
    try:
        response = requests.get(url)
        response.raise_for_status()  # Raise an exception for HTTP errors (status codes >= 400)
        
        # Parse JSON response
        json_data = response.json()
        
        # Check if JSON data is list or array
        if isinstance(json_data, list):
            num_rows = len(json_data)
            total_rooms = num_rows
            return total_rooms
        else:
            print("JSON data is not a list or array")
        
    except requests.exceptions.RequestException as e:
        print("Error calling API:", e)

def get_json(endpoint_url):
    
    url = endpoint_url
    
    try:
        response = requests.get(url)
        response.raise_for_status()  # Raise an exception for HTTP errors (status codes >= 400)
        
        # Parse the JSON response
        json_data = response.json()
        
        # Check if the JSON data is a list or array
        if isinstance(json_data, list):

            return json_data
        else:
            print("JSON data is not a list or array")
        
    except requests.exceptions.RequestException as e:
        print("Error calling API:", e)

def filter_bookings_by_date(bookings, target_date):
    filtered_bookings = []
    for booking in bookings:
        booking_date = booking['date_booking_made'].split('T')[0]  # Extracting date part
        if booking_date == target_date:
            filtered_bookings.append(booking)
    return filtered_bookings
    
url_get_rooms = 'http://localhost:8080/api/rooms'
url_get_bookings = 'http://localhost:8080/api/bookings'

total_rooms = count_rows_in_json(url_get_rooms)
bookings_json = get_json(url_get_bookings)

booking_target_date = '2024-02-20'
filtered_bookings = filter_bookings_by_date( bookings_json , booking_target_date )

# Print statements
print("Number of rooms:", total_rooms, "\n")

for booking in filtered_bookings:
    print(booking, "\n")