import React, {useState} from 'react';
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
import {DatePicker} from "@mui/x-date-pickers/DatePicker";
import CloseIcon from "@mui/icons-material/Close";
import QueueIcon from "@mui/icons-material/Queue";

/**
 * This is a dummy data for the rooms.
 * TODO: Data fetch from an API
 *
 * @type {[{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},{price: number, channel: string, id: number, floor: string, type: string, room: string, status: string},null,null,null,null,null,null,null,null,null]}
 */
const dummyRows = [
    { id: 1, room: '1A', floor: '1', status: '0', type: 'Single', channel: 'Booking.com', price: 50 },
    { id: 2, room: '2B', floor: '2', status: '1', type: 'Double', channel: 'Airbnb', price: 80 },
    { id: 3, room: '3A', floor: '3', status: '0', type: 'Double', channel: 'Airbnb', price: 80 },
    { id: 4, room: '3B', floor: '3', status: '1', type: 'Family', channel: 'Airbnb', price: 120 },
    { id: 5, room: '3C', floor: '3', status: '1', type: 'Family', channel: 'Booking.com', price: 110 },
    { id: 6, room: '3D', floor: '3', status: '1', type: 'Family', channel: 'Airbnb', price: 120 },
    { id: 7, room: '3E', floor: '3', status: '1', type: 'Family', channel: 'Airbnb', price: 120 },
    { id: 8, room: '1B', floor: '1', status: '1', type: 'Single', channel: 'Booking.com', price: 50 },
    { id: 9, room: '2C', floor: '2', status: '1', type: 'Double', channel: 'Airbnb', price: 80 },
    { id: 10, room: '3F', floor: '3', status: '1', type: 'Double', channel: 'Airbnb', price: 80 },
    { id: 11, room: '3G', floor: '3', status: '2', type: 'Family', channel: 'Airbnb', price: 120 },
    { id: 12, room: '3H', floor: '3', status: '2', type: 'Family', channel: 'Booking.com', price: 110 },
    { id: 13, room: '3I', floor: '3', status: '2', type: 'Family', channel: 'Airbnb', price: 120 },
    { id: 14, room: '3J', floor: '3', status: '2', type: 'Family', channel: 'Airbnb', price: 120 },
];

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
    const [roomType, setRoomType] = React.useState('');

    const handleChange = (event) => {
        setRoomType(event.target.value);
    };

    return (
        <FormControl fullWidth>
            <InputLabel id="room-type-select-label">Room Type</InputLabel>
            <Select
                labelId="room-type-select-label"
                id="room-type-select"
                value={roomType}
                label="Room Type"
                onChange={handleChange}
            >
                <MenuItem value="">
                    <em>None</em>
                </MenuItem>
                <MenuItem value={0}>Single</MenuItem>
                <MenuItem value={1}>Double</MenuItem>
                <MenuItem value={2}>Twin</MenuItem>
                <MenuItem value={3}>Family</MenuItem>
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
                <LocalizationProvider dateAdapter={AdapterDayjs}>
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
                <LocalizationProvider dateAdapter={AdapterDayjs}>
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
 * @returns {JSX.Element}
 * @constructor
 */
const FilterComponent = ({ dateIn, handleDateInChange, dateOut, handleDateOutChange }) => {
    return (
        <Paper style={{padding: '20px'}}>
            <Box style={{marginTop: '10px'}}>
                <RoomIdTextField />
            </Box>
            <Box style={{marginTop: '10px'}}>
                <FloorSelect />
            </Box>
            <Box style={{marginTop: '10px'}}>
                <RoomTypeSelect />
            </Box>
            <Box>
                <DatePickers dateIn={dateIn} handleDateInChange={handleDateInChange} dateOut={dateOut} handleDateOutChange={handleDateOutChange} />
            </Box>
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
                        key={room.id}
                        value={room.id.toString()}
                        control={<Radio />}
                        label={`${room.room} - Floor ${room.floor} (${room.type})`}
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
 * @param handleAddRoom
 * @returns {JSX.Element}
 * @constructor
 */
export const AddRervationDialog = ({ open, handleClose, handleAddRoom }) => {

    const [roomToBeAdded, setRoomToBeAdded] = useState({});
    const [selectedRoom, setSelectedRoom] = useState('');
    const [dateIn, setDateIn] = React.useState(null);
    const [dateOut, setDateOut] = React.useState(null);

    // Handle the change when a room from 'Available Rooms' is selected
    const handleRoomChange = (event) => {
        setSelectedRoom(event.target.value);
        const selectedRoomData = dummyRows.find(room => room.id.toString() === event.target.value);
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

        handleAddRoom(roomWithDates);
    };

    return (
        <Dialog open={open} onClose={handleClose} style={{padding: '10px'}} maxWidth={"md"}>
            <Box style={{padding: '15px'}}>
                <IconButton aria-label="close" onClick={handleClose} style={{ position: 'absolute', top: '10px', right: '10px' }}>
                    <CloseIcon />
                </IconButton>
                <DialogTitle fontWeight="bold">
                    Add Reservation
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={8}>
                        <Grid item xs={4}>
                            <FilterComponent dateIn={dateIn} handleDateInChange={handleDateInChange} dateOut={dateOut} handleDateOutChange={handleDateOutChange} />
                        </Grid>
                        <Grid item xs={8}>
                            <AvailableRoomsRadioGroup selectedRoom={selectedRoom} handleRoomChange={handleRoomChange} rooms={dummyRows} />
                        </Grid>
                    </Grid>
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
