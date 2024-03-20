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
    Grid,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Radio,
    RadioGroup,
    Select,
    TextField,
    Typography
} from "@mui/material";
import {LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import "dayjs/locale/en-gb";
import {DatePicker} from "@mui/x-date-pickers/DatePicker";
import CloseIcon from "@mui/icons-material/Close";
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import axios from "axios";
import serverUrl from "../../config/host";
import toast from "react-hot-toast";

/**
 * Text field for Room ID in the filter component
 * @returns {JSX.Element}
 * @constructor
 */
const RoomIdTextField = (props) => {

    const handleChange = (event) => {
        props.setRoomId(event.target.value);
    };

    return (
        <TextField
            fullWidth
            id="room-id"
            label="Room ID"
            value={props.roomId}
            onChange={handleChange}
        />
    );
}

/**
 * Select component for selecting the floor in the filter component
 * @returns {JSX.Element}
 * @constructor
 */
const FloorSelect = (props) => {

    const handleChange = (event) => {
        props.setFloor(event.target.value);
    };

    return (
        <FormControl fullWidth>
            <InputLabel id="floor-select-label">Floor</InputLabel>
            <Select
                labelId="floor-select-label"
                id="floor-select"
                value={props.floor}
                label="Floor"
                onChange={handleChange}
            >
                <MenuItem value="">
                    <em>None</em>
                </MenuItem>
                <MenuItem value={"0"}>0</MenuItem>
                <MenuItem value={"1"}>1</MenuItem>
                <MenuItem value={"2"}>2</MenuItem>
                <MenuItem value={"3"}>3</MenuItem>
            </Select>
        </FormControl>
    );
}

/**
 * Select component for selecting the room type in the filter component
 * @returns {JSX.Element}
 * @constructor
 */
const RoomTypeSelect = (props) => {

    const [roomTypes, setRoomTypes] = React.useState([]);
    const getRoomTypes = () => {
        axios
            .get(serverUrl + "/api/rooms/roomtype")
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {
                    const transformedData = res.data.map(res => ({
                        roomTypeId: res.room_type_id,
                        roomTypeName: res.room_type_name,
                        bedType: res.bed_type,
                    }));
                    console.log(transformedData);
                    setRoomTypes(transformedData);
                } else {
                    console.error('Unexpected response structure:', res.data);
                    setRoomTypes([]);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    }

    const handleRoomTypeIdChange = (event) => {
        props.setSelectedRoomTypeId(event.target.value);
        console.log("roomTypeId changed: " + props.selectedRoomTypeId);
    };
    useEffect(() => {
        getRoomTypes();
    }, []);
    return (
        <FormControl fullWidth>
            <InputLabel id="room-type-select-label">Room Type</InputLabel>
            <Select
                labelId="room-type-select-label"
                id="room-type-select"
                label="Room Type"
                defaultValue={props.selectedRoomTypeId}
                onChange={handleRoomTypeIdChange}
            >
                {roomTypes.map((roomType) => (
                    <MenuItem key={roomType.roomTypeId} value={roomType.roomTypeId}>
                        {roomType.roomTypeName} - {roomType.bedType}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}

/**
 * Date pickers for the check-in and check-out dates in the filter component
 * TODO: Date validation, dates should be today or later, check-out date should be later than check-in date
 * TODO: DateIn and DateOut should be a required field
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
const DatePickers = (props) => {
    return (
        <Box style={{marginTop: '10px'}}>
            <FormControl fullWidth>
                {/* Datepicker for Search */}
                <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={"en-gb"}>
                    <DatePicker
                        label="Date in"
                        value={props.dateIn}
                        onChange={props.handleDateInChange}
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
                        value={props.dateOut}
                        onChange={props.handleDateOutChange}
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
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
const FilterComponent = (props) => {
    return (
        <Paper style={{padding: '20px', marginBottom: '10px'}}>
            <Box style={{marginTop: '10px', marginBottom: '10px'}}>
                <RoomIdTextField roomId={props.roomId} setRoomId={props.setRoomId}/>
            </Box>
            <Box style={{marginBottom: '10px'}}>
                <FloorSelect floor={props.floor} setFloor={props.setFloor}/>
            </Box>
            <Box style={{marginBottom: '10px'}}>
                <RoomTypeSelect selectedRoomTypeId={props.selectedRoomTypeId} setSelectedRoomTypeId={props.setSelectedRoomTypeId}/>
            </Box>
            <Box style={{marginBottom: '10px'}}>
                <DatePickers dateIn={props.dateIn} handleDateInChange={props.handleDateInChange} dateOut={props.dateOut}
                             handleDateOutChange={props.handleDateOutChange}/>
            </Box>
            <Button onClick={props.getAvailableRooms} variant={"contained"} startIcon={<SearchRoundedIcon />} fullWidth>
                Search
            </Button>
        </Paper>
    );
}

/**
 * Radio group for selecting the available rooms
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
const AvailableRoomsRadioGroup = (props) => {
    return (
        <FormControl component="fieldset">
            <Typography variant="h5">
                Available Rooms
            </Typography>
            {props.rooms.length === 0 ? (
                <Typography style={{marginTop: '20px'}}>
                    No Data.
                </Typography>
            ) : (
                <RadioGroup
                    aria-label="rooms"
                    name="rooms"
                    value={props.selectedRoom}
                    onChange={props.handleRoomChange}
                    sx={{padding: '20px', overflowY: 'auto', maxHeight: '330px'}}
                >
                    {props.rooms.map(room => (
                        <FormControlLabel
                            key={room.roomId}
                            value={room.roomId.toString()}
                            control={<Radio/>}
                            label={`Room ${room.roomId} - Floor ${room.floor} (${room.type})`}
                        />
                    ))}
                </RadioGroup>)}
        </FormControl>
    );
}
/**
 * The dialog component for adding a room
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
export const EditReservationDialog = (props) => {

    const [reservedRooms, setReservedRooms] = useState({}); // The room to be added to the reservation
    const [selectedRoomTypeId, setSelectedRoomTypeId] = useState(props.reservationToEdit.roomTypeId);
    const [dateIn, setDateIn] = React.useState(props.reservationToEdit.checkInDate);
    const [dateOut, setDateOut] = React.useState(props.reservationToEdit.checkOutDate);
    const [availableRooms, setAvailableRooms] = useState([]);
    const [selectedRoom, setSelectedRoom] = useState(''); // The selected room from the 'Available Rooms' radio group
    const [roomId, setRoomId] = React.useState(props.reservationToEdit.roomId.toString());
    const [floor, setFloor] = React.useState(props.reservationToEdit.floor.toString());

    // Handle the change when a room from 'Available Rooms' is selected
    const handleRoomChange = (event) => {
        setSelectedRoom(event.target.value);
        const selectedRoomData = availableRooms.find(room => room.roomId.toString() === event.target.value);
        setReservedRooms(selectedRoomData);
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
        if (Object.keys(reservedRooms).length === 0) {
            toast.error('Please select a room to add', { duration: 1000 });
            return;
        }

        // Handle adding the room with selected dates
        const roomWithDates = {
            ...reservedRooms, // This is a room object
            checkInDate: dateIn.format('YYYY-MM-DD'),
            checkOutDate: dateOut.format('YYYY-MM-DD'),
        };
        try {
            props.handleEditReservation(roomWithDates, props.reservationToEdit);
        }
        catch (e) {
            console.log("Duplicate booking entered")
        }
    };

    const getAvailableRooms = () => {
        if (!dateIn || !dateOut) {
            toast.error('Please select check-in and check-out dates', { duration: 1000 });
            setSelectedRoom('')
            return;
        }
        if (dateIn.isAfter(dateOut) || dateIn.isSame(dateOut)) {
            toast.error('Check-out date should be later than check-in date', { duration: 1000 });
            setSelectedRoom('')
            return;
        }
        console.log("Fetching Available Rooms...");
        console.log({
            roomTypeID: 1,
            dateIn: dateIn.format('YYYY-MM-DD'),
            dateOut: dateOut.format('YYYY-MM-DD'),
        });
        axios
            .post(serverUrl + "/api/bookings/filterRooms", {
                roomTypeID: selectedRoomTypeId,
                dateIn: dateIn.format('YYYY-MM-DD'),
                dateOut: dateOut.format('YYYY-MM-DD'),
            })
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {
                    console.log(res.data);
                    let transformedData = res.data.map(row => ({
                        roomId: row.room_id,
                        type: row.room_type_id,
                        price: row.price_per_night,
                        status: row.room_status,
                        floor: row.floor,
                    }));
                    // Filter by roomId if roomId is not an empty string
                    if (roomId !== '') {
                        transformedData = transformedData.filter(row => row.roomId.toString().includes(roomId));
                    }
                    // Filter by floor if floor is not an empty string
                    if (floor !== '') {
                        transformedData = transformedData.filter(row => row.floor.toString() === floor);
                    }
                    setAvailableRooms(transformedData);
                    if (transformedData.length === 0) {
                        toast.error('No available rooms found', { duration: 1000 });
                    }
                } else {
                    console.error('Unexpected response structure:', res.data);
                    setAvailableRooms([]);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };

    // Loads the default values for the filters when clicking edit
    useEffect(() => {
        setSelectedRoom('');
        setDateIn(props.reservationToEdit.checkInDate);
        setDateOut(props.reservationToEdit.checkOutDate);
        setAvailableRooms([]);
        setReservedRooms({});
        console.log("roomTypeId: " + props.reservationToEdit.roomTypeId); // outputs the correct room type but does not display correctly
        setSelectedRoomTypeId(props.reservationToEdit.roomTypeId);
        setRoomId(props.reservationToEdit.roomId.toString());
        setFloor(props.reservationToEdit.floor.toString());
    }, [props.open]);

    return (
        <Dialog open={props.open} onClose={props.handleClose} style={{padding: '10px'}} maxWidth={"md"}>
            <Box style={{padding: '15px'}}>
                <IconButton aria-label="close" onClick={props.handleClose}
                            style={{position: 'absolute', top: '10px', right: '10px'}}>
                    <CloseIcon/>
                </IconButton>
                <DialogTitle fontWeight="bold">
                    Edit Reservation: Room {props.reservationToEdit.roomId}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} rowSpacing={2}>
                        <Grid item sm={12} md={5}>
                            <FilterComponent dateIn={dateIn} handleDateInChange={handleDateInChange}
                                             dateOut={dateOut} handleDateOutChange={handleDateOutChange}
                                             getAvailableRooms={getAvailableRooms} selectedRoomTypeId={selectedRoomTypeId}
                                             setSelectedRoomTypeId={setSelectedRoomTypeId}
                                             roomId={roomId} setRoomId={setRoomId} floor={floor} setFloor={setFloor}
                            />
                        </Grid>
                        <Grid item sm={12} md={7} sx={{overflow: 'hidden'}}>
                            <AvailableRoomsRadioGroup selectedRoom={selectedRoom} handleRoomChange={handleRoomChange}
                                                      rooms={availableRooms} roomId={roomId} setRoomId={setRoomId}
                                                      floor={floor} setFloor={setFloor}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={props.handleClose}
                        color="primary"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleAddRoomClick}
                        variant={"contained"}
                        color="primary"
                    >
                        Confirm
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
}
