import requests
import random
from datetime import datetime, timedelta
import time

SERVER = 'http://localhost:8080/api'
USER_API = 'https://api.api-ninjas.com/v1/randomuser'
CHANNELS = ['Shopify', 'Booking.com', 'AirBnB']


# returns the available room Ids for a specific room type on a specific date
def get_available_rooms(room_type_id, start_date):
    endpoint = f"{SERVER}/bookings/availableRooms/{room_type_id}/{start_date.strftime('%Y-%m-%d')}"
    response = requests.get(endpoint)
    if response.status_code == 200:
        data = response.json()
        print(data['roomsIds'])
        return data['roomsIds']
    else:
        print(f"Failed to fetch available rooms. Status code: {response.status_code}, Message: {response.text}")
        return None


# creates guest record in database for booking
def create_guest():
    # Making call to an API to generate random customer data
    guest_data_api = requests.get(USER_API, headers={'X-Api-Key': 't9qbe2dlDpB9I2jaoButXA==aetGhAx7hTfWh6av'}).json()
    endpoint = f"{SERVER}/guests/create"
    guest_data = {
        'firstName': guest_data_api['name'].split(" ")[0],
        'lastName': guest_data_api['name'].split(" ")[1],
        'emailAddress': guest_data_api['email'],
        'phoneNumber': "+44" + ''.join(str(random.randint(0, 9)) for _ in range(11)),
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


# creates a random number of room reservation for each guest, between 1 - 5 (inclusive)
def create_room_reservations(start_date, list_room_ids, amount_of_rooms):
    end_date = start_date + timedelta(days=random.randint(1, 30))

    # formatting dates in desired format
    start_date, end_date = start_date.strftime('%Y-%m-%d'), end_date.strftime('%Y-%m-%d')

    json_data_list = []
    for _ in range(amount_of_rooms):
        check_in_date, check_out_date = start_date, end_date
        data = {
            'roomId': random.choice(list_room_ids),
            'checkInDate': check_in_date,
            'checkOutDate': check_out_date
        }
        list_room_ids.remove(data['roomId'])  # removes room ID once allocated to a guest
        json_data_list.append(data)
    return json_data_list


# creates a booking if rooms are available and performs POST reqeust to API endpoint
def create_booking(room_type_id, start_date):
    available_rooms = get_available_rooms(room_type_id, start_date)  # available room IDs
    rooms_to_be_booked = random.randint(1, 5)
    print(rooms_to_be_booked)
    if available_rooms is not None and len(available_rooms) >= rooms_to_be_booked:
        # If rooms are available we create the guest
        guest_data = create_guest()
        booking_data = {
            "rooms": create_room_reservations(start_date, available_rooms, rooms_to_be_booked),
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
        print("Booking failed. No available rooms for this room type on this date.")


# Simulate bookings coming in at regular intervals
while True:
    # Generate random room type ID and date
    room_type_id = random.randint(1, 20)  # Update with actual room type IDs
    date = datetime.now() + timedelta(days=random.randint(1, 30))  # Update with actual date format

    create_booking(room_type_id, date)
    time.sleep(1)  # Sleep for 5 seconds between each booking simulation
