import requests
import random
from datetime import datetime, timedelta
import time

SERVER = 'http://localhost:8080/api'
USER_API = 'https://api.api-ninjas.com/v1/randomuser'
CHANNELS = ['Shopify', 'Booking.com', 'AirBnB']

"""
1. This script simulates the booking process by generating random guest data and creating bookings for a specific room type at 3 second intervals.
2. Run this script until no availabilities are left for the specific room type.
3. Then, delete some of the bookings from the UI to free up some rooms while keeping the script running.
4. This will allow the script to continue creating bookings until no availabilities are left.
5. This demonstrates how the system avoid double bookings.
"""

# returns the available room Ids for a specific room type on a specific date
def get_available_rooms(room_type_id, start_date):
    endpoint = f"{SERVER}/bookings/availableRooms/{room_type_id}/{start_date.strftime('%Y-%m-%d')}"
    response = requests.get(endpoint)
    if response.status_code == 200:
        data = response.json()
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


# creates a random number of room reservation for each guest, between 1 - 3 (inclusive)
def create_room_reservations(start_date, list_room_ids, amount_of_rooms):
    end_date = start_date + timedelta(days=random.randint(1, 3))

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
    
    rooms_to_be_booked = random.randint(1, 3)

    print("-------BOOKING INFORMATION-------")
    print(f"Check-in Date: {start_date.strftime('%Y-%m-%d')}")
    print(f"Number of rooms: {rooms_to_be_booked}")
    print(f"Room type ID: {room_type_id}")
    print(f"Available rooms: {available_rooms}")

    if available_rooms is not None and len(available_rooms) >= rooms_to_be_booked:
        # if rooms are available we create the guest
        guest_data = create_guest()
        booking_data = {
            "rooms": create_room_reservations(start_date, available_rooms, rooms_to_be_booked),
            "channel": CHANNELS[random.randint(0, len(CHANNELS) - 1)],
            "guestId": guest_data[0],
            "notes": guest_data[1]
        }
        endpoint = f"{SERVER}/bookings/processBooking"
        # making API call for booking to be entered into the database
        response = requests.post(endpoint, json=booking_data)
        if response.status_code == 200:
            data = response.json()
            print(f"Booking ID {data['details']['bookingId']} created successfully for guest id: {booking_data['guestId']}.")
            print(f"Room ID(s) assigned: {[room['roomId'] for room in data['details']['rooms']]}\n")
        else:
            print(f"Failed to create booking. Status code: {response.status_code}")
    else:
        print(f"Booking failed. No available rooms for room type {room_type_id} on {start_date.strftime('%Y-%m-%d')}.\n")


# simulate bookings coming in at regular intervals
while True:
    # generate random room type ID and date
    room_type_id = 2  

    # change the date here
    date = datetime.strptime("2024-05-10", '%Y-%m-%d')

    create_booking(room_type_id, date)
    time.sleep(3)  # sleep for 3 seconds between each booking simulation
