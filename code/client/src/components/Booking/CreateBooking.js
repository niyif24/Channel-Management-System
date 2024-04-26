import React, {useEffect, useState} from "react";
import {Layout} from "../Layout";
import dayjs from 'dayjs';
import {
    Button,
    FormControl,
    Grid,
    IconButton,
    InputAdornment,
    InputLabel,
    MenuItem,
    OutlinedInput,
    Paper,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";
import {LocalizationProvider} from '@mui/x-date-pickers';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs'
import {DatePicker} from "@mui/x-date-pickers/DatePicker";
import {useNavigate} from "react-router-dom";
import SaveIcon from "@mui/icons-material/Save";
import QueueIcon from '@mui/icons-material/Queue';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import ArrowBackIcon from '@mui/icons-material/ArrowBackIosRounded';
import {AddReservationDialog} from "./AddReservationDialog";
import {EditReservationDialog} from "./EditReservationDialog";
import axios from "axios";
import serverUrl from "../../config/host";
import toast from "react-hot-toast";


// Sample request body for creating a booking
// const requestBodyTest = {
//     newBooking: true, // or false, depending on the scenario
//     // Include other properties as required by your API
//     rooms: [
//         {
//             roomId: 1,
//             checkInDate: "2024-03-03",
//             checkOutDate: "2024-03-04",
//         },
//         {
//             roomId: 2,
//             checkInDate: "2024-03-03",
//             checkOutDate: "2024-03-04",
//         }
//     ],
//     guestId: 12, // Sample data, replace with actual guest ID
//     channel: "Shopify",
//     notes: "Room with volcano scenery",
//     // If it's not a new booking, you would also include bookingId here
// };



export function CreateBooking() {
    const [guestName,setGuestName] = useState('');
    const [guestId, setGuestId] = useState();

    useEffect(() => {
        const guestAttached = localStorage.getItem('attachGuestName');
        const guestIdAttached = localStorage.getItem('guestId');
        setGuestName(guestAttached);
        const parsedGuestId = Number(guestIdAttached);
        setGuestId(parsedGuestId);
        console.log("guestAttached: " + guestAttached);
        console.log("guestIdAttached: " + guestIdAttached);
        console.log("guestId: " + parsedGuestId); // Log the parsed value
        setRequestBody(prevState => ({
            ...prevState,
            guestId: parsedGuestId // Update requestBody with parsedGuestId
        }));
    },[]);

    const navigate = useNavigate();
    const [reservations, setReservations] = useState([]);
    const [requestBody, setRequestBody] = useState({
        newBooking: true,
        guestId: guestId, // Sample data, replace with actual guest ID when the attach guest feature is implemented
        rooms: [],
        channel: "Reception",
        notes: "",
    });

    const handleAttachGuest = () => {
        // Navigate to 'Attach Guest' page
        navigate('/NewBooking');
    };

    const [open, setOpen] = useState(false);
    const handleOpenDialog = () => {
        setOpen(true);
    };

    const handleCloseDialog = () => {
        setOpen(false);
    };

    const handleAddReservation = (row) => {
        try {
            if (reservations.length === 0)
            {
                console.log("Not arrat");
            }
            else{
                duplicate();
            }}
        catch (error){
            console.log("Error caught");
        }

        // Validation check to ensure no items are added
        // Check all items in reservations data structure.
        const duplicate = reservations.map((item,index) => {
            if (item.roomId === row.roomId && item.floor === row.floor) {
                const startBooking = new Date(item.checkInDate);
                const endBooking = new Date(item.checkOutDate);
                const newStartBooking = new Date(row.checkInDate);
                const newEndBooking = new Date(row.checkOutDate);

                if ((newStartBooking >= startBooking && newStartBooking < endBooking) || (newEndBooking > startBooking && newEndBooking <= endBooking)) {
                    setOpen(false);
                    toast.error("Add Room Unsuccessful - Date Overlap");
                    throw new Error("Date overlap in booking");
                }
            }
        });

        // This Data will be used to display the rooms in the table
        setReservations(prevData => [...prevData, {
            roomId: row.roomId,
            floor: row.floor,
            type: row.type,
            typeName: row.typeName,
            checkInDate: row.checkInDate,
            checkOutDate: row.checkOutDate,
            price: row.price,
            status: row.status,
        }]);

        // Update the request body with the new room data
        setRequestBody(prevState => ({
            ...prevState, // Spread the existing state to retain other key-value pairs
            rooms: [
                ...prevState.rooms, // Spread the existing rooms array to retain existing room data
                {
                    roomId: row.roomId,
                    checkInDate: row.checkInDate,
                    checkOutDate: row.checkOutDate,
                }
            ]
        }));
        console.log("Create Booking...");
        console.log(requestBody);
        setOpen(false);
    };

    const handleEditReservation = (newReservation, oldReservation) => {
        // Update the reservation in the table
        console.log("Old Reservation: ", oldReservation);
        console.log("New Reservation: ", newReservation);
        const updatedReservations = reservations.map((item) => {
            console.log(dayjs(item.checkInDate).format('YYYY-MM-DD') === dayjs(oldReservation.checkInDate).format('YYYY-MM-DD'));
            if (
                item.roomId === oldReservation.roomId &&
                dayjs(item.checkInDate).format('YYYY-MM-DD') === dayjs(oldReservation.checkInDate).format('YYYY-MM-DD') &&
                dayjs(item.checkOutDate).format('YYYY-MM-DD') === dayjs(oldReservation.checkOutDate).format('YYYY-MM-DD')) {
                return {
                    ...item,
                    roomId: newReservation.roomId,
                    floor: newReservation.floor,
                    type: newReservation.type,
                    typeName: newReservation.typeName,
                    checkInDate: dayjs(newReservation.checkInDate).format('YYYY-MM-DD'),
                    checkOutDate: dayjs(newReservation.checkOutDate).format('YYYY-MM-DD'),
                    price: newReservation.price,
                    status: newReservation.status,
                };
            } else {
                return item;
            }
        });
        setReservations(updatedReservations);
        setRequestBody(prevState => ({
            ...prevState, // Spread the existing state to retain other key-value pairs
            rooms: [
                ...prevState.rooms.filter(room => room.roomId !== oldReservation.roomId), // Spread the existing rooms array to retain existing room data
                {
                    roomId: newReservation.roomId,
                    checkInDate: newReservation.checkInDate,
                    checkOutDate: newReservation.checkOutDate,
                }
            ]
        }));
        console.log("Updated Reservations: ", updatedReservations);
    };

    const handleRemoveReservation = (row) => {
        // Remove the room from the table
        setReservations(reservations.filter((room) => !(room.roomId === row.roomId && room.checkInDate === row.checkInDate && room.checkOutDate === row.checkOutDate)));
        setRequestBody(prevState => ({
            ...prevState,
            rooms: prevState.rooms.filter((room) => !(room.roomId === row.roomId && room.checkInDate === row.checkInDate && room.checkOutDate === row.checkOutDate))
        }));
    };

    const handleUpdateChannel = (event) => {
        setRequestBody(prevState => ({
            ...prevState,
            channel: event.target.value,
        }));
    };

    const handleUpdateNotes = (event) => {
        setRequestBody(prevState => ({
            ...prevState,
            notes: event.target.value,
        }));
    };

    const handleSaveClick = () => {
        // TODO: If the guest is not attached, show an error message
        if (requestBody.guestId === undefined) {
            // Show an error message
            toast.error("Please attach a guest to the booking.");
            return;
        }
        if (requestBody.rooms.length === 0) {
            // Show an error message
            toast.error("Please add a room to the booking.");
            return;
        }
        // if (requestBody.channel === "") {
        //     // Show an error message
        //     toast.error("Please select a channel for the booking.");
        //     return;
        // }
        // Make a POST request to the backend to create a new booking
        console.log("Posting...");
        console.log(requestBody);
        axios
            .post(serverUrl + "/api/bookings/processBooking", requestBody)
            .then((res) => {
                // if get successful response from api call
                console.log(res.data);
                navigate('/booking');
            })
            .catch((err) => {
                console.log(err);
                // setMessage("Unable to fetch from backend.");
            });
    };

    const handleBack = () => {
        navigate('/booking');
    };

    return (
        <Layout>
            <div style={{margin: '0 20px 20px 20px' }}>
                <div style={{display: 'flex', flexDirection: 'row', margin:'20px 0px 20px 0px'}}>
                    <IconButton
                        variant="outlined"
                        onClick={handleBack}
                    >
                        <ArrowBackIcon /> {/* This is the icon for the back button */}
                    </IconButton>
                    <Typography variant="h4" fontWeight="bold">
                        Create Booking
                    </Typography>
                </div>

                <Button variant={"contained"} color={"primary"} onClick={handleSaveClick} startIcon={<SaveIcon />} style={{marginBottom: '20px'}}>
                    Save
                </Button>

                {/*TODO: Pass the guest id to this page from the 'Attach Guest' page*/}
                <Grid container spacing={2} rowSpacing={2}>
                    <Grid item xs={12} lg={4}>
                        <FormControl fullWidth>
                            <FormControl  style={{marginBottom: '20px'}}>
                                <InputLabel> Guest Name</InputLabel>
                                <OutlinedInput
                                    endAdornment={
                                        <InputAdornment position="end">
                                            <Button onClick={handleAttachGuest} margin="dense" startIcon={<PersonAddIcon />}>
                                                Attach Guest
                                            </Button>
                                        </InputAdornment>
                                    }
                                    value={guestName || ''}
                                    label="Guest Name"
                                    disabled={true}
                                />
                            </FormControl>
                            {/*</Grid>*/}
                            <FormControl style={{marginBottom: '20px'}}>
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DatePicker
                                        readOnly
                                        defaultValue={dayjs(new Date())}
                                        format={'DD/MM/YYYY'}
                                        label="Date Booking Made"
                                    />
                                </LocalizationProvider>
                            </FormControl>
                            <FormControl fullWidth style={{marginBottom: '20px'}}>
                                <InputLabel id="source-label">Channel</InputLabel>
                                <Select
                                    label="Channel"
                                    defaultValue={requestBody.channel}
                                    onChange={handleUpdateChannel}
                                >
                                    <MenuItem value={"AirBnb"}>AirBnb</MenuItem>
                                    <MenuItem value={"Booking.com"}>Booking.com</MenuItem>
                                    <MenuItem value={"Shopify"}>Shopify</MenuItem>
                                    <MenuItem value={"Telephone"}>Telephone</MenuItem>
                                    <MenuItem value={"Reception"}>Reception</MenuItem>
                                </Select>
                            </FormControl>
                            <FormControl fullWidth>
                                <TextField
                                    id="outlined-multiline-static"
                                    label="Notes"
                                    multiline
                                    rows={4}
                                    defaultValue=""
                                    variant="outlined"
                                    onChange={handleUpdateNotes}
                                />
                            </FormControl>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} lg={8} sx={{overflow: 'hidden'}}>
                        <div style={{display: 'flex'}}>
                            <Typography style={{marginRight: '10px'}}>
                                <h3>Reservations</h3>
                            </Typography>
                            <Button variant="text" onClick={handleOpenDialog} startIcon={<QueueIcon />}>
                                Add Reservation
                            </Button>
                        </div>

                        <FormControl fullWidth>
                            <RoomTable reservations={reservations} handleEditReservation={handleEditReservation} handleRemoveReservation={handleRemoveReservation} style={{marginBottom: '10px'}}/>
                            <TotalPrice reservations={reservations} />
                        </FormControl>
                    </Grid>
                </Grid>
                <AddReservationDialog open={open} handleClose={handleCloseDialog} handleAddRoom={handleAddReservation}/>
            </div>
        </Layout>
    );
}

export const TotalPrice = (props) => {
    // Calculate total price based on room data and the number of days booked for each room
    const totalPrice = props.reservations.reduce((sum, room) => {
        const checkInDate = dayjs(room.checkInDate);
        const checkOutDate = dayjs(room.checkOutDate);
        const duration = checkOutDate.diff(checkInDate, 'day');
        return sum + (room.price * duration);
    }, 0);

    return (
        <FormControl fullWidth>
            <Typography>
                <h3> Total Price </h3>
            </Typography>
            <TextField
                id="outlined-read-only-input"
                value={totalPrice}
                InputProps={{
                    readOnly: true,
                    startAdornment: <InputAdornment position="start">£</InputAdornment>,
                }}
                variant="standard"
                margin="dense"
            />
        </FormControl>
    );
};

const RoomTable = (props) => {
    const [open, setOpen] = useState(false);
    const [selectedReservation, setSelectedReservation] = useState(null); // Add state for selected reservation

    const handleOpenDialog = (reservation) => {
        setSelectedReservation(reservation); // Set selected reservation when opening dialog
        console.log("Reservation: ", reservation);
        console.log("Selected Reservation: ", selectedReservation);
        setOpen(true);
    };

    const handleCloseDialog = () => {
        setOpen(false);
    };

    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>RoomId</TableCell>
                        <TableCell>Floor</TableCell>
                        <TableCell>Type</TableCell>
                        <TableCell>Checkin Date</TableCell>
                        <TableCell>Checkout Date</TableCell>
                        <TableCell>Price Per Night</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>
                {/*If no rooms are selected display message in the center of the table*/}
                {props.reservations.length > 0 ? (
                    <TableBody>
                        {props.reservations.map((reservation, index) => (
                            <TableRow key={index}>
                                <TableCell>{reservation.roomId}</TableCell>
                                <TableCell>{reservation.floor}</TableCell>
                                <TableCell>{reservation.typeName}</TableCell>
                                <TableCell>{reservation.checkInDate}</TableCell>
                                <TableCell>{reservation.checkOutDate}</TableCell>
                                <TableCell>{reservation.price}</TableCell>
                                <TableCell>
                                    <IconButton margin="dense" onClick={() => handleOpenDialog(reservation)} color={'primary'} style={{marginRight: '5px'}}>
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton margin="dense" onClick={() => props.handleRemoveReservation(reservation)} color={'primary'} >
                                        <DeleteIcon/>
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                ) : (
                    <TableHead>
                        <Typography>
                            <div style={{padding: '16px'}}>No room selected.</div>
                        </Typography>
                    </TableHead>
                )}
            </Table>

            {selectedReservation && (
                <EditReservationDialog
                    open={open}
                    handleClose={handleCloseDialog}
                    handleEditReservation={props.handleEditReservation}
                    reservationToEdit={{
                        roomId: selectedReservation.roomId,
                        checkInDate: dayjs(new Date(selectedReservation.checkInDate)),
                        checkOutDate: dayjs(new Date(selectedReservation.checkOutDate)),
                        roomTypeId: selectedReservation.type,
                        floor: selectedReservation.floor
                    }}
                />
            )}
        </TableContainer>
    );
};

