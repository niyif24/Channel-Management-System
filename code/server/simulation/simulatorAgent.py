import requests
import random
import time

SERVER = 'http://localhost:8080/api'
USER_API = 'https://api.api-ninjas.com/v1/randomuser'
CHANNELS = ['Shopify', 'Booking.com', 'AirBnB']


# returns the available room Ids for a specific room type on a specific date
def get_available_rooms(room_type_id, date):
    endpoint = f"{SERVER}/bookings/availableRooms/{room_type_id}/{date}"
    response = requests.get(endpoint)
    if response.status_code == 200:
        data = response.json()
        return data['roomsIds']
    else:
        print(f"Failed to fetch available rooms. Status code: {response.status_code}")
        return None


# creates guest record in database for booking
def create_guest():
    # Making call to an API to generate random customer data
    guest_data_api = requests.get(USER_API, headers={'X-Api-Key': 't9qbe2dlDpB9I2jaoButXA==aetGhAx7hTfWh6av'}).json()
    endpoint = f"{SERVER}/guests/create"
    guest_data = {
        'first_name': guest_data_api['name'].split(" ")[0],
        'last_name': guest_data_api['name'].split(" ")[1],
        'email_address': guest_data_api['email'],
        'phone_number': "+44" + ''.join(str(random.randint(0, 9)) for _ in range(11)),
        'notes': "Random Notes"
    }

    # Posting data to endpoint to be stored in database
    response = requests.post(endpoint, json=guest_data)
    if response.status_code == 200:
        data = response.json()
        return [data['details']['guest_id'], data['details']['notes']]
    else:
        print(f"Failed to create guest. Status code: {response.status_code}")
        return None


# creates a booking if rooms are available and performs POST reqeust to API endpoint
def create_booking(room_type_id, date):
    available_rooms = get_available_rooms(room_type_id, date)
    if available_rooms is not None and len(available_rooms) > 0:
        # If rooms are available we create the guest
        guest_data = create_guest()
        booking_data = {
            "rooms": [],
            "channel": CHANNELS[random.randint(0, len(CHANNELS) - 1)],
            "guestId": guest_data[0],
            "notes": guest_data[1]
        }
        endpoint = f"{SERVER}/bookings/processBooking"
        # Making API call for booking to be entered into the database
        response = requests.post(endpoint, json=booking_data)
        if response.status_code == 200:
            print(f"Booking created successfully for guest id: {booking_data['guestId']}")
        else:
            print(f"Failed to create booking. Status code: {response.status_code}")
    else:
        print("Booking failed. No available rooms.")
