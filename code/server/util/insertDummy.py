import random
from datetime import datetime, timedelta

import warnings

# Disable all warnings
warnings.filterwarnings('ignore')

# Define actual prices for each room ID
room_prices = {
    2: 49,
    3: 72,
    4: 72,
    5: 80,
    7: 80,
    8: 105,
    9: 105,
    10: 72,
    11: 49,
    12: 49,
    13: 250,
    14: 330,
    15: 72,
    16: 80,
    17: 80,
    18: 105,
    19: 49,
    20: 49,
    21: 72,
    22: 49,
    23: 49,
    24: 49,
    25: 49,
    26: 49,
    27: 72,
    28: 80,
    29: 135,
    30: 135,
    31: 65,
    32: 105,
    33: 105,
    34: 80,
    35: 105,
    36: 105,
    37: 80,
    38: 80,
    39: 72,
    40: 72,
    41: 49,
    42: 49,
    43: 72,
    44: 72,
    45: 80,
    46: 80,
    47: 80,
    48: 80,
    49: 49,
    50: 135
}

# Function to generate a random date within a given range
def random_date(start_date, end_date):
    delta = end_date - start_date
    random_days = random.randint(0, delta.days)
    return start_date + timedelta(days=random_days)

# Function to generate SQL INSERT queries for dummy bookings
def generate_booking_queries(num_records, start_booking_id):
    queries = []
    channels = ['Shopify', 'booking.com', 'AirBnB']
    start_date = datetime(2024, 7, 1) # Change here
    end_date = datetime(2024, 7, 31) # Change here
    
    for i in range(start_booking_id, start_booking_id + num_records):
        guest_id = random.randint(12, 58)
        channel = random.choice(channels)
        rooms = random.randint(1, 3)
        amount = sum(room_prices[room_id] for room_id in random.sample(room_prices.keys(), rooms))
        notes = 'Random booking notes.'
        date_booking_made = random_date(start_date, end_date)
        check_in_date = random_date(date_booking_made, end_date)
        
        query = f"INSERT INTO booking (booking_id, guest_id, date_booking_made, channel, total_price, total_rooms_booked, notes) VALUES ({i}, {guest_id}, '{date_booking_made.strftime('%Y-%m-%d')}', '{channel}', {amount}, {rooms}, '{notes}');"
        queries.append(query)
    
    return queries

# Function to generate SQL INSERT queries for dummy reservations associated with bookings
def generate_reservation_queries(booking_id, num_rooms, date_booking_made):
    queries = []
    
    start_date = date_booking_made
    end_date = start_date + timedelta(days=30)
    
    for room_id in random.sample(room_prices.keys(), num_rooms):
        check_in_date = random_date(start_date, end_date)
        check_out_date = check_in_date + timedelta(days=1)
        reservation_status = 'pending'
        price = room_prices[room_id]
        
        query = f"INSERT INTO reservation (booking_id, room_id, checkin_date, checkout_date, price, reservation_status) VALUES ({booking_id}, {room_id}, '{check_in_date.strftime('%Y-%m-%d')}', '{check_out_date.strftime('%Y-%m-%d')}', {price}, '{reservation_status}');"
        queries.append(query)
    
    return queries

# Number of dummy bookings to generate
num_records = 70 # Change here
start_booking_id = 678 # Change here
booking_queries = generate_booking_queries(num_records, start_booking_id)
reservation_queries = []

# Print the generated SQL INSERT queries for bookings
print("---- Booking Queries ----")
for query in booking_queries:
    print(query)

    # Extract booking_id from the query
    booking_id = int(query.split('(')[2].split(',')[0])

    # Extracting date_booking_made
    date_booking_made_str = query.split('(')[2].split(',')[2].strip().replace("'", '')

    # Generate reservation queries for each booking
    num_rooms = int(query.split('(')[2].split(',')[5])
    reservation_queries.extend(generate_reservation_queries(booking_id, num_rooms, datetime.strptime(date_booking_made_str, '%Y-%m-%d')))

# Print the generated SQL INSERT queries for reservations
print("\n---- Reservation Queries ----")
for query in reservation_queries:
    print(query)
