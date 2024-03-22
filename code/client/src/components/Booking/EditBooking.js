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
import {DataTable} from "../DataTable";
import {GridColDef} from "@mui/x-data-grid";
import {format} from "date-fns";


// NOTES For Implementing save
// Reservations are stored in reservationInfoTable
// Booking details (updated as user updates the input boxes) are stored in currentBookingInfo

    export function EditBooking() {
        const navigate = useNavigate();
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

        const updateReservationTable = () => {
            // This Data will be used to display the rooms in the table
            //     const transformedData = reservationInfo.map(booking => ({
            //         id: booking.reservation_id,
            //         room_id: booking.room_id,
            //         floor: booking.room_floor,
            //         type: booking.room_type,
            //         checkInDate: booking.checkin_date,
            //         checkOutDate: booking.checkout_date,
            //         price: booking.price,
            //         status: booking.reservation_status,
            //     }));
            //     setReservationInfoTable(transformedData);
            //     console.log(reservationInfo);
            setOpen(false);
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
        };


        useEffect(() => {
            const fetchedID = localStorage.getItem('identification')
            setEditBookingID(fetchedID);
            getBookingPreEdit(fetchedID);
            updateReservationTable();
        },[]);

        const handleSaveClick = () => {
            // Make a POST request to the backend to create a new booking
            console.log("Posting...");
            console.log(currentBookingInfo);
            console.log(reservationInfoTable);
            const reservationInput = reservationInfoTable.map(rooms => ({
                roomId : rooms.room_id,
                checkInDate: format(new Date(rooms.checkInDate), 'yyyy-MM-dd'),
                checkOutDate: format(new Date(rooms.checkOutDate), 'yyyy-MM-dd'),
            }));


            const requiredData = {
                bookingId: currentBookingInfo.bookingID,
                rooms: reservationInput,
                guestId: guestId,
                channel: currentBookingInfo._channel,
                notes : currentBookingInfo.notes,
            };
            console.log(requiredData);
            axios
                .put(serverUrl + "/api/bookings/edit", requiredData)
                .then((res) => {
                    // if get successful response from api call
                    console.log(res.data);
                })
                .catch((err) => {
                    console.log(err);
                });
            navigate('/booking');
        };

        const handleAddReservation = () =>{
            //
        }
        //Constant to store the info on left side of screen
        const [currentBookingInfo, setCurrentBookingInfo] = useState([]);
        const [guestId, setGuestId] = useState([]);
        const [reservationInfoTable, setReservationInfoTable] = useState([]);
        const dataColumns: GridColDef[] = [
            {field: 'room_id', headerName: 'RoomID', width: 150},
            {field: 'floor', headerName: 'Floor', width: 150},
            {field: 'type', headerName: 'Type', width: 150},
            { field: 'checkInDate', headerName: 'CheckInDate', width: 150 },
            { field: 'checkOutDate', headerName: 'CheckoutDate', width: 150 },
            { field: 'price', headerName: 'Price', width: 200 },
            { field: 'status', headerName: 'Status', width: 120 },
        ]
        // API call to fetch data
        const getBookingPreEdit = (id) =>{
            console.log("Fetching Booking & reservation ...")
            axios
                .get(serverUrl + "/api/bookings/bookingDetails/"+id)
                .then((returnData) => {
                        const requiredData = (() => ({
                            bookingID: returnData.data.booking_id,
                            _channel: capitalize(returnData.data.channel),
                            notes: returnData.data.notes,
                            total_price: returnData.data.total_price,
                            name: returnData.data.first_name + " " + returnData.data.last_name,
                        }));
                        const transformedData = returnData.data.reservations.map(booking => ({
                            id: booking.reservation_id,
                            room_id: booking.room_id,
                            floor: booking.room_floor,
                            type: booking.room_type,
                            checkInDate: booking.checkin_date,
                            checkOutDate: booking.checkout_date,
                            price: booking.price,
                            status: booking.reservation_status,
                        }));
                        setReservationInfoTable(transformedData);
                        setCurrentBookingInfo(requiredData);
                        setGuestId(returnData.data.guest_id);
                    }
                )
        }

        const handleBack = () => {
            navigate(-1);
        };

        return (
            <Layout>
                <div style={{margin: '0 20px 20px 20px' }}>
                    <div style={{display: 'flex', flexDirection: 'row', margin:'20px 0px 20px 0px'}}>
                        <IconButton
                            variant={"outlined"}
                            onClick={handleBack}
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
                        <FormControl fullWidth>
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
                                <InputLabel>Channel</InputLabel>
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
                            <DataTable
                                rows={reservationInfoTable}
                                columns={dataColumns}
                                getRowId={(row) => row.id} // Use 'booking_id' as the unique row identifier
                            />
                            <FormControl fullWidth>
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


