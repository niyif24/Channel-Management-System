import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {Layout} from "../Layout";
    import dayjs from 'dayjs';
    import {
    Button, capitalize,
    FormControl,
    Grid, IconButton,
    InputAdornment,
    InputLabel,
    MenuItem, OutlinedInput,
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
    import {DatePicker} from '@mui/x-date-pickers/DatePicker';
    import SaveIcon from '@mui/icons-material/Save';
    import QueueIcon from '@mui/icons-material/Queue';
    import DeleteIcon from '@mui/icons-material/Delete';
    import EditIcon from '@mui/icons-material/Edit';
    import ArrowBackIcon from '@mui/icons-material/ArrowBackIosRounded';
    import {AddReservationDialog} from './AddReservationDialog';
    import axios from 'axios';
    import serverUrl from '../../config/host';
    export function EditBooking() {
        const navigate = useNavigate();
        const [reservation, setReservation] = useState([]);
        const [editBookingID,setEditBookingID] = useState(-1);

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
            // This Data will be used to display the rooms in the table
            setReservation(prevData => [...prevData, {
                id: row.roomId,
                floor: row.floor,
                type: row.type,
                checkInDate: row.checkInDate,
                checkOutDate: row.checkOutDate,
                price: row.price,
                status: row.status,
            }]);

            // Update the request body with the new room data
            // setRequestBody(prevState => ({
            //     ...prevState, // Spread the existing state to retain other key-value pairs
            //     rooms: [
            //         ...prevState.rooms, // Spread the existing rooms array to retain existing room data
            //         {
            //             roomId: row.roomId,
            //             checkInDate: row.checkInDate,
            //             checkOutDate: row.checkOutDate,
            //         }
            //     ]
            // }));
            console.log("Create Booking...");
            setOpen(false);
        };

        const handleRemoveReservation = (row) => {
            // Remove the room from the table
            // setReservation(reservation.filter((room) => room.id !== row.id));
            // setRequestBody(prevState => ({
            //     ...prevState,
            //     rooms: prevState.rooms.filter((room) => room.roomId !== row.id)
            // }));
        };

        const handleUpdateGuest = (event) => {
            const requiredData = {
                bookingID: currentBookingInfo.bookingID,
                _channel: currentBookingInfo._channel,
                notes: currentBookingInfo.notes,
                total_price : currentBookingInfo.total_price,
                name : event.target.value,
            }
            setCurrentBookingInfo(requiredData);
            console.log(requiredData);
        };
        const handleUpdateChannel = (event) => {
            const requiredData = {
                bookingID: currentBookingInfo.bookingID,
                _channel: event.target.value,
                notes: currentBookingInfo.notes,
                total_price : currentBookingInfo.total_price,
                name : currentBookingInfo.name,
            }
            setCurrentBookingInfo(requiredData);
            console.log(requiredData);
        };

        const handleUpdateNotes = (event) => {
            const requiredData = {
                bookingID: currentBookingInfo.bookingID,
                _channel: currentBookingInfo._channel,
                notes: event.target.value,
                total_price : currentBookingInfo.total_price,
                name : currentBookingInfo.name,
            }
            setCurrentBookingInfo(requiredData);
            console.log(requiredData);
            console.log(currentBookingInfo);
        };


        useEffect(() => {
            const fetchedID = localStorage.getItem('identification')
            setEditBookingID(fetchedID);
            getBookingPreEdit(fetchedID);
        },[]);


        const handleSaveClick = () => {
            // // TODO: If the guest is not attached, show an error message
            // // Make a POST request to the backend to create a new booking
            // console.log("Posting...");
            // console.log(requestBody);
            // axios
            //     .post("http://" + serverUrl + ":8080/api/bookings/create", requestBody)
            //     .then((res) => {
            //         // if get successful response from api call
            //         console.log(res.data);
            //     })
            //     .catch((err) => {
            //         console.log(err);
            //         // setMessage("Unable to fetch from backend.");
            //     });
            // navigate('/booking');
        };

        //Constant to store the info on left side of screen
        const [currentBookingInfo, setCurrentBookingInfo] = useState([]);
        // API call to fetch data
        const getBookingPreEdit = (id) =>{
            console.log("Fetching Booking & reservation ...")
            axios
                .get("http://" + serverUrl + ":8080/api/bookings/bookingDetails/"+id)
                .then((returnData) => {
                        const requiredData = (() => ({
                            bookingID: returnData.data.booking_id,
                            _channel: capitalize(returnData.data.channel),
                            notes: returnData.data.notes,
                            total_price : returnData.data.total_price,
                            name : returnData.data.first_name + " " + returnData.data.last_name,
                        }));
                        setCurrentBookingInfo(requiredData);
                        console.log(capitalize(returnData.data.first_name + " " + returnData.data.last_name,));
                        console.log(returnData);

                }
                )
        }

        return (
            <Layout>
                <div style={{margin: '0 20px 20px 20px' }}>
                    <div style={{display: 'flex', flexDirection: 'row', margin:'20px 0px 20px 0px'}}>
                        <IconButton
                            variant={"outlined"}
                        >
                            <ArrowBackIcon />
                        </IconButton>
                        <Typography variant="h4" fontWeight="bold">
                            Edit Booking
                        </Typography>
                    </div>

                    <Button variant={"contained"} color={"primary"} onClick={handleSaveClick} startIcon={<SaveIcon />} style={{marginBottom: '10px'}}>
                        Save
                    </Button>
                    <Typography variant="h6" fontWeight="bold">
                        Booking ID : {editBookingID}
                    </Typography>
                    {/*TODO: Pass the guest id to this page from the 'Attach Guest' page*/}
                    <Grid container spacing={2} rowSpacing={2}>
                        <Grid item xs={4}>
                        <FormControl>
                                <FormControl style={{marginBottom: '20px',marginTop: '20px'}}>
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DatePicker
                                        readOnly
                                        defaultValue={dayjs(new Date())}
                                        format={'DD/MM/YYYY'}
                                        label="Date Booking Made"
                                    />
                                </LocalizationProvider>
                                </FormControl>
                                <FormControl  style={{marginBottom: '20px'}}>
                                    <InputLabel>Guest Name</InputLabel>
                                    <OutlinedInput
                                        label="Guest Name"
                                        value={currentBookingInfo.name || ''}
                                        onChange={handleUpdateGuest}
                                    />
                                </FormControl>
                            <FormControl  style={{marginBottom: '20px'}}>
                            <Select
                                value= {currentBookingInfo._channel || 'Loading'}
                                onChange={handleUpdateChannel}
                                label="Channel"
                            >
                                <MenuItem value={"AirBnB"}>AirBnB</MenuItem>
                                <MenuItem value={"Booking.com"}>Booking.com</MenuItem>
                                <MenuItem value={"Shopify"}>Shopify</MenuItem>
                                <MenuItem value={"Telephone"}>Telephone</MenuItem>
                                <MenuItem value={"Reception"}>Reception</MenuItem>
                                <MenuItem value={"Loading"}>Loading</MenuItem>
                            </Select>
                            </FormControl>
                                <FormControl fullWidth style={{marginBottom: '20px'}}>
                                    <TextField
                                        id="outlined-multiline-static"
                                        label="Notes"
                                        multiline
                                        rows={4}
                                        value={currentBookingInfo.notes || ''}
                                        variant="outlined"
                                        onChange={handleUpdateNotes}
                                    />
                                </FormControl>
                        </FormControl>
                        </Grid>
                        <Grid item xs="8">
                            <div style={{display: 'flex'}}>
                                <Typography style={{marginRight: '10px'}}>
                                    <h3>Reservations</h3>
                                </Typography>
                                <Button variant="text" onClick={handleOpenDialog} startIcon={<QueueIcon />}>
                                    Add Reservation
                                </Button>
                            </div>

                            <FormControl fullWidth>
                                <RoomTable roomsData={reservation} handleRemoveReservation={handleRemoveReservation} style={{marginBottom: '10px'}}/>
                                <FormControl fullWidth>
                                    <TextField
                                        id="outlined-read-only-input"
                                        label="Total Price"
                                        value={currentBookingInfo.total_price}
                                        InputProps={{
                                            readOnly: true,
                                            startAdornment: <InputAdornment position="start">£</InputAdornment>,
                                        }}
                                        variant="standard"
                                        margin="dense"
                                    />
                                </FormControl>
                            </FormControl>
                        </Grid>
                    </Grid>
                    <AddReservationDialog open={open} handleClose={handleCloseDialog} handleAddRoom={handleAddReservation} />
                </div>
            </Layout>
        );
    }



    const RoomTable = ({ roomsData, handleRemoveReservation }) => {
        return (
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>RoomId</TableCell>
                            <TableCell>Floor</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Checkin Date</TableCell>
                            <TableCell>Checkout Date</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    {/*If no rooms are selected display message in the center of the table*/}
                    {roomsData.length > 0 ? (
                        <TableBody>
                            {roomsData.map((room, index) => (
                                <TableRow key={index}>
                                    <TableCell>{room.id}</TableCell>
                                    <TableCell>{room.floor}</TableCell>
                                    <TableCell>{room.type}</TableCell>
                                    <TableCell>{room.checkInDate}</TableCell>
                                    <TableCell>{room.checkOutDate}</TableCell>
                                    <TableCell>{room.price}</TableCell>
                                    <TableCell>
                                        <Select defaultValue={room.status} style={{width: '160px'}}>
                                            <MenuItem value={0}>Not Checked In</MenuItem>
                                            <MenuItem value={1}>Checked In</MenuItem>
                                            <MenuItem value={2}>Checked Out</MenuItem>
                                        </Select>
                                    </TableCell>
                                    <TableCell>
                                        <Button margin="dense" onClick={() => {}} startIcon={<EditIcon />} style={{marginRight: '5px'}}>
                                            Edit
                                        </Button>
                                        <Button margin="dense" onClick={handleRemoveReservation(room)} startIcon={<DeleteIcon />}>
                                            Remove
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>) : (
                        <TableHead>
                            <Typography>
                                <p>No room selected.</p>
                            </Typography>
                        </TableHead>
                    )}
                </Table>
            </TableContainer>
        );
    };

