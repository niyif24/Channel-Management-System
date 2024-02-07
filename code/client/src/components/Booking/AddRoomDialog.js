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

const dummyRoomsData = [
    { id: 1, room: '1A', floor: '1', status: 'Available', type: 'Single', channel: 'Booking.com'},
    { id: 2, room: '2B', floor: '2', status: 'Available', type: 'Double', channel: 'Airbnb'},
    { id: 3, room: '3A', floor: '3', status: 'Available', type: 'Double', channel: 'Airbnb'},
    { id: 4, room: '3B', floor: '3', status: 'Available', type: 'Family', channel: 'Airbnb'},
    { id: 5, room: '3C', floor: '3', status: 'Available', type: 'Family', channel: 'Booking.com'},
    { id: 6, room: '3D', floor: '3', status: 'Available', type: 'Family', channel: 'Airbnb'},
    { id: 7, room: '3E', floor: '3', status: 'Available', type: 'Family', channel: 'Airbnb'},
    { id: 8, room: '1B', floor: '1', status: 'Available', type: 'Single', channel: 'Booking.com'},
    { id: 9, room: '2C', floor: '2', status: 'Available', type: 'Double', channel: 'Airbnb'},
    { id: 10, room: '3F', floor: '3', status: 'Available', type: 'Double', channel: 'Airbnb'},
    { id: 11, room: '3G', floor: '3', status: 'Available', type: 'Family', channel: 'Airbnb'},
    { id: 12, room: '3H', floor: '3', status: 'Available', type: 'Family', channel: 'Booking.com'},
    { id: 13, room: '3I', floor: '3', status: 'Available', type: 'Family', channel: 'Airbnb'},
    { id: 14, room: '3J', floor: '3', status: 'Available', type: 'Family', channel: 'Airbnb'},
];


function RoomTypeSelect() {
    const [roomType, setRoomType] = React.useState('');

    const handleChange = (event) => {
        setRoomType(event.target.value);
    };

    return (
        <FormControl>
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
                <MenuItem value={10}>Single</MenuItem>
                <MenuItem value={20}>Double</MenuItem>
                <MenuItem value={30}>Twin</MenuItem>
                <MenuItem value={40}>Family</MenuItem>
            </Select>
        </FormControl>
    );
}

export const AddRoomDialog = ({ open, handleClose, handleAddRoom }) => {

    let roomToBeAdded = undefined;

    const [selectedRoom, setSelectedRoom] = useState('');

    const handleRoomChange = (event) => {
        setSelectedRoom(event.target.value);
        roomToBeAdded = dummyRoomsData.find(room => room.id === event.target.value);
        // console.log(roomToBeAdded);
    };

    let handleAddRoomClick = () => {
        if (roomToBeAdded === undefined) {
            alert('Please select a room to add');
            return;
        }
        handleAddRoom(roomToBeAdded);
    }

    return (
        <Dialog open={open} onClose={handleClose} style={{padding: '10px'}} maxWidth={"md"}>
            <Box style={{padding: '15px'}}>

                <IconButton aria-label="close" onClick={handleClose} style={{ position: 'absolute', top: '10px', right: '10px' }}>
                    <CloseIcon />
                </IconButton>
                <DialogTitle fontWeight="bold">
                    Add Room
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={8}>
                        {/* Add your form fields here */}
                        <Grid item xs={4}>
                            <Paper style={{padding: '20px'}}>
                                <TextField
                                    fullWidth
                                    label="Room ID"
                                    name="roomId"
                                    style={{marginTop: '10px'}}
                                    // value={roomData.roomId}
                                    // onChange={handleChange}
                                />
                                <FormControl fullWidth style={{marginTop: '10px'}}>
                                    <InputLabel id="floor-label">Floor</InputLabel>
                                    <Select
                                        label="Floor"
                                    >
                                        <MenuItem value=""><em>None</em></MenuItem>
                                        <MenuItem value={0}>0</MenuItem>
                                        <MenuItem value={1}>1</MenuItem>
                                        <MenuItem value={2}>2</MenuItem>
                                        <MenuItem value={3}>3</MenuItem>
                                    </Select>
                                </FormControl>
                                <FormControl fullWidth style={{marginTop: '10px'}}>
                                    <RoomTypeSelect />
                                </FormControl>
                                <FormControl fullWidth style={{marginTop: '10px'}}>
                                    {/* Datepicker for Search */}
                                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                                        <DatePicker label="Date in" style={{ width: '160px' }} />
                                    </LocalizationProvider>
                                </FormControl>
                                <FormControl fullWidth style={{marginTop: '10px'}}>
                                    {/* Datepicker for Search */}
                                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                                        <DatePicker label="Date Out" style={{ width: '160px' }} />
                                    </LocalizationProvider>
                                </FormControl>

                            </Paper>

                        </Grid>
                        <Grid item xs={8}>
                            <FormControl component="fieldset">
                                <FormLabel component="legend">Available Rooms</FormLabel>
                                <RadioGroup
                                    aria-label="rooms"
                                    name="rooms"
                                    value={selectedRoom}
                                    onChange={handleRoomChange}
                                    sx={{padding: '20px', overflowY: 'auto', maxHeight: '330px'}}
                                >
                                    {dummyRoomsData.map(room => (
                                        <FormControlLabel
                                            key={room.id}
                                            value={room.id.toString()}
                                            control={<Radio />}
                                            label={`${room.room} - Floor ${room.floor} (${room.type})`}
                                        />
                                    ))}
                                </RadioGroup>
                            </FormControl>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={handleAddRoomClick}
                        startIcon={<QueueIcon />}
                        variant={"outlined"}
                        color="primary"
                    >
                        Add
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
}
