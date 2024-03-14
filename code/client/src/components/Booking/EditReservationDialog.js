import React, {useEffect, useState} from 'react';
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    FormLabel,
    Grid,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Radio,
    RadioGroup,
    Select,
    TextField
} from "@mui/material";
import {LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import "dayjs/locale/en-gb";
import {DatePicker} from "@mui/x-date-pickers/DatePicker";
import CloseIcon from "@mui/icons-material/Close";
import axios, {get} from "axios";
import serverUrl from "../../config/host";

// /**
//  * This is a dummy data for the rooms.
//  * TODO: Data fetch from an API
//  *
//  * @type {[{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},null,null,null,null,null,null,null,null,null]}
//  */
// const dummyRows = [
//     { id: 1, room: '1A', floor: '1', status: '0', type: 'Single', channel: 'Booking.com', price: 50 },
//     { id: 2, room: '2B', floor: '2', status: '1', type: 'Double', channel: 'Airbnb', price: 80 },
//     { id: 3, room: '3A', floor: '3', status: '0', type: 'Double', channel: 'Airbnb', price: 80 },
//     { id: 4, room: '3B', floor: '3', status: '1', type: 'Family', channel: 'Airbnb', price: 120 },
//     { id: 5, room: '3C', floor: '3', status: '1', type: 'Family', channel: 'Booking.com', price: 110 },
//     { id: 6, room: '3D', floor: '3', status: '1', type: 'Family', channel: 'Airbnb', price: 120 },
//     { id: 7, room: '3E', floor: '3', status: '1', type: 'Family', channel: 'Airbnb', price: 120 },
//     { id: 8, room: '1B', floor: '1', status: '1', type: 'Single', channel: 'Booking.com', price: 50 },
//     { id: 9, room: '2C', floor: '2', status: '1', type: 'Double', channel: 'Airbnb', price: 80 },
//     { id: 10, room: '3F', floor: '3', status: '1', type: 'Double', channel: 'Airbnb', price: 80 },
//     { id: 11, room: '3G', floor: '3', status: '2', type: 'Family', channel: 'Airbnb', price: 120 },
//     { id: 12, room: '3H', floor: '3', status: '2', type: 'Family', channel: 'Booking.com', price: 110 },
//     { id: 13, room: '3I', floor: '3', status: '2', type: 'Family', channel: 'Airbnb', price: 120 },
//     { id: 14, room: '3J', floor: '3', status: '2', type: 'Family', channel: 'Airbnb', price: 120 },
// ];

/**
 * Text field for Room ID in the filter component
 * @returns {JSX.Element}
 * @constructor
 */
const RoomIdTextField = () => {
    const [roomId, setRoomId] = React.useState('');

    const handleChange = (event) => {
        setRoomId(event.target.value);
    };

    return (
        <TextField
            fullWidth
            id="room-id"
            label="Room ID"
            value={roomId}
            onChange={handleChange}
        />
    );
}

/**
 * Select component for selecting the floor in the filter component
 * @returns {JSX.Element}
 * @constructor
 */
const FloorSelect = () => {
    const [floor, setFloor] = React.useState('');

    const handleChange = (event) => {
        setFloor(event.target.value);
    };

    return (
        <FormControl fullWidth>
            <InputLabel id="floor-select-label">Floor</InputLabel>
            <Select
                labelId="floor-select-label"
                id="floor-select"
                value={floor}
                label="Floor"
                onChange={handleChange}
            >
                <MenuItem value="">
                    <em>None</em>
                </MenuItem>
                <MenuItem value={0}>0</MenuItem>
                <MenuItem value={1}>1</MenuItem>
                <MenuItem value={2}>2</MenuItem>
                <MenuItem value={3}>3</MenuItem>
            </Select>
        </FormControl>
    );
}

/**
 * Select component for selecting the room type in the filter component
 * @returns {JSX.Element}
 * @constructor
 */
const RoomTypeSelect = () => {
    return (
        <FormControl fullWidth>
            <InputLabel id="room-type-select-label">Room Type</InputLabel>
            <Select
                labelId="room-type-select-label"
                id="room-type-select"
                label="Room Type"
            >
                {/*<MenuItem value="">*/}
                {/*    <em>None</em>*/}
                {/*</MenuItem>*/}
                {/*TODO: Fetch room types from the server*/}
                <MenuItem value={0}>Type 0</MenuItem>
                <MenuItem value={1}>Type 1</MenuItem>
                <MenuItem value={2}>Type 2</MenuItem>
                <MenuItem value={3}>Type 3</MenuItem>
            </Select>
        </FormControl>
    );
}

/**
 * Date pickers for the check-in and check-out dates in the filter component
 * TODO: Date validation, dates should be today or later, check-out date should be later than check-in date
 * TODO: DateIn and DateOut should be a required field
 * @param dateIn
 * @param handleDateInChange
 * @param dateOut
 * @param handleDateOutChange
 * @returns {JSX.Element}
 * @constructor
 */
const DatePickers = ({ dateIn, handleDateInChange, dateOut, handleDateOutChange }) => {
    return (
        <Box style={{marginTop: '10px'}}>
            <FormControl fullWidth>
                {/* Datepicker for Search */}
                <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={"en-gb"}>
                    <DatePicker
                        label="Date in"
                        value={dateIn}
                        onChange={handleDateInChange}
                        disablePast
                        style={{ width: '160px' }}
                    />
                </LocalizationProvider>
            </FormControl>
            <FormControl fullWidth style={{marginTop: '10px'}}>
                {/* Datepicker for Search */}
                <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={"en-gb"}>
                    <DatePicker
                        label="Date Out"
                        value={dateOut}
                        onChange={handleDateOutChange}
                        disablePast
                        style={{ width: '160px' }} />
                </LocalizationProvider>
            </FormControl>
        </Box>
    );
}

/**
 * Filter component for filtering the rooms
 * TODO: Add the filter functionality. The AvailableRoomsRadioGroup should be updated based on the filter. Both client side and server side filtering should be implemented.
 * @param dateIn
 * @param handleDateInChange
 * @param dateOut
 * @param handleDateOutChange
 * @param getAvailableRooms
 * @param getAvailableRooms
 * @returns {JSX.Element}
 * @constructor
 */
const FilterComponent = ({
                             dateIn,
                             handleDateInChange,
                             dateOut,
                             handleDateOutChange,
                             getAvailableRooms,
                         }) => {
    return (
        <Paper style={{padding: '20px'}}>
            <Box style={{marginTop: '10px'}}>
                <RoomIdTextField/>
            </Box>
            <Box style={{marginTop: '10px'}}>
                <FloorSelect/>
            </Box>
            <Box style={{marginTop: '10px'}}>
                <RoomTypeSelect/>
            </Box>
            <Box>
                <DatePickers dateIn={dateIn} handleDateInChange={handleDateInChange} dateOut={dateOut}
                             handleDateOutChange={handleDateOutChange}/>
            </Box>
            <Button onClick={getAvailableRooms}>
                Search Available Rooms
            </Button>
        </Paper>
    );
}

/**
 * Radio group for selecting the available rooms
 * @param selectedRoom
 * @param handleRoomChange
 * @param rooms
 * @returns {JSX.Element}
 * @constructor
 */
const AvailableRoomsRadioGroup = ({ selectedRoom, handleRoomChange, rooms }) => {
    return (
        <FormControl component="fieldset">
            <FormLabel component="legend">Available Rooms</FormLabel>
            <RadioGroup
                aria-label="rooms"
                name="rooms"
                value={selectedRoom}
                onChange={handleRoomChange}
                sx={{padding: '20px', overflowY: 'auto', maxHeight: '330px'}}
            >
                {rooms.map(room => (
                    <FormControlLabel
                        key={room.roomId}
                        value={room.roomId.toString()}
                        control={<Radio/>}
                        label={`Room ${room.roomId} - Floor ${room.floor} (${room.type})`}
                    />
                ))}
            </RadioGroup>
        </FormControl>
    );
}
/**
 * The dialog component for adding a room
 * @param open
 * @param handleClose
 * @param handleEditRoom
 * @param defDateIn
 * @param defDateOut
 * @returns {JSX.Element}
 * @constructor
 */
export const EditReservationDialog = ({open, handleClose, handleEditRoom, defDateIn, defDateOut}) => {

    const [roomToBeAdded, setRoomToBeAdded] = useState({});
    const [selectedRoom, setSelectedRoom] = useState('');
    const [dateIn, setDateIn] = React.useState(defDateIn);
    const [dateOut, setDateOut] = React.useState(defDateOut);
    // const [defDateIn, setDefDateIn] = React.useState(currentDateIn);

    // Handle the change when a room from 'Available Rooms' is selected
    const handleRoomChange = (event) => {
        setSelectedRoom(event.target.value);
        const selectedRoomData = rooms.find(room => room.roomId.toString() === event.target.value);
        setRoomToBeAdded(selectedRoomData);
    };

    // Handle the change when check in date is selected
    const handleDateInChange = (newValue) => {
        setDateIn(newValue);
    };

    // Handle the change when check out date is selected
    const handleDateOutChange = (newValue) => {
        setDateOut(newValue);
    };

    // Handle the click event when the 'Add' button in the dialog is clicked
    // TODO: More Frontend Restrictions
    const handleAddRoomClick = () => {
        if (Object.keys(roomToBeAdded).length === 0) {
            alert('Please select a room to add');
            return;
        }

        if (!dateIn || !dateOut) {
            alert('Please select both check-in and check-out dates');
            return;
        }

        // Handle adding the room with selected dates
        const roomWithDates = {
            ...roomToBeAdded,
            checkInDate: dateIn.format('YYYY-MM-DD'),
            checkOutDate: dateOut.format('YYYY-MM-DD'),
        };

        handleEditRoom(roomWithDates.checkInDate, roomWithDates.checkOutDate);
    };

    const [rooms, setRooms] = useState([]);
    const getAvailableRooms = () => {
        console.log("Fetching Available Rooms...");
        console.log({
            roomTypeID: 1,
            dateIn: dateIn.format('YYYY-MM-DD'),
            dateOut: dateOut.format('YYYY-MM-DD'),
        });
        axios
            .post("http://" + serverUrl + ":8080/api/bookings/filterRooms", {
                roomTypeID: 1,
                dateIn: dateIn.format('YYYY-MM-DD'),
                dateOut: dateOut.format('YYYY-MM-DD'),
            })
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {
                    console.log(res.data);
                    const transformedData = res.data.map(row => ({
                        roomId: row.room_id,
                        type: row.room_type_id,
                        price: row.price_per_night,
                        status: row.room_status,
                        floor: row.floor,
                    }));
                    setRooms(transformedData);
                } else {
                    console.error('Unexpected response structure:', res.data);
                    setRooms([]);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };

    return (
        <Dialog open={open} onClose={handleClose} style={{padding: '10px'}} maxWidth={"md"}>
            <Box style={{padding: '15px'}}>
                <IconButton aria-label="close" onClick={handleClose}
                            style={{position: 'absolute', top: '10px', right: '10px'}}>
                    <CloseIcon/>
                </IconButton>
                <DialogTitle fontWeight="bold">
                    Edit Reservation
                </DialogTitle>
                <DialogContent>
                    <FilterComponent dateIn={dateIn} handleDateInChange={handleDateInChange}
                                     dateOut={dateOut} handleDateOutChange={handleDateOutChange}
                                     getAvailableRooms={getAvailableRooms}
                    />
                    <AvailableRoomsRadioGroup selectedRoom={selectedRoom} handleRoomChange={handleRoomChange}
                                              rooms={rooms}/>
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={handleClose}
                        color="primary"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleAddRoomClick}
                        variant={"contained"}
                        color="primary"
                    >
                        Add
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
}
