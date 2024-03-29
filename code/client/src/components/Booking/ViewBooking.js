import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {Layout} from "../Layout";
import dayjs from 'dayjs';
import {
    Button,
    capitalize,
    FormControl,
    Grid,
    IconButton,
    InputAdornment,
    InputLabel,
    MenuItem,
    OutlinedInput,
    Select, Table, TableCell, TableRow, TableBody, TableContainer, TableHead,
    TextField,
    Typography, Paper
} from "@mui/material";
import {LocalizationProvider} from '@mui/x-date-pickers';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs'
import {DatePicker} from '@mui/x-date-pickers/DatePicker';
import EditIcon from '@mui/icons-material/Edit';
import ArrowBackIcon from '@mui/icons-material/ArrowBackIosRounded';
import axios from 'axios';
import serverUrl from '../../config/host';
import {format} from 'date-fns';
import {TotalPrice} from "./CreateBooking";

export function ViewBooking() {
    const navigate = useNavigate();
    const [editBookingID, setEditBookingID] = useState(-1);

    useEffect(() => {
        const fetchedID = localStorage.getItem('identification')
        setEditBookingID(fetchedID);
        getBookingPreEdit(fetchedID);
    }, []);

    const [currentBookingInfo, setCurrentBookingInfo] = useState([]);
    const [reservationInfoTable, setReservationInfoTable] = useState([]);
    const dataColumns = [
        { field: 'room_id', headerName: 'RoomID', width: 150 },
        { field: 'floor', headerName: 'Floor', width: 150 },
        { field: 'type', headerName: 'Type', width: 150 },
        { field: 'checkInDate', headerName: 'CheckInDate', width: 150 },
        { field: 'checkOutDate', headerName: 'CheckoutDate', width: 150 },
        { field: 'price', headerName: 'Price', width: 200 },
        { field: 'status', headerName: 'Status', width: 120 },
    ]

    const getBookingPreEdit = (id) => {
        console.log("Fetching Booking & reservation ...")
        axios
            .get(serverUrl + "/api/bookings/bookingDetails/" + id)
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
                    roomId: booking.room_id,
                    floor: booking.room_floor,
                    type: booking.room_type,
                    checkInDate: booking.checkin_date,
                    checkOutDate: booking.checkout_date,
                    price: booking.price,
                    status: booking.reservation_status,
                }));
                setReservationInfoTable(transformedData);
                setCurrentBookingInfo(requiredData);
            })
    }

    const handleBackClick = () => {
        navigate(-1); // Navigate back to booking screen
    };

    const handleEditClick = () => {
        navigate('/EditBooking');
    };

    return (
        <Layout>
            <div style={{ margin: '0 20px 20px 20px' }}>
                <div style={{ display: 'flex', flexDirection: 'row', margin: '20px 0px 20px 0px' }}>
                    <IconButton
                        variant={"outlined"}
                        onClick={handleBackClick} // Attach onClick handler for back button
                    >
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h4" fontWeight="bold">
                        View Booking
                    </Typography>

                </div>

                <Button variant={"contained"} color={"primary"} onClick={handleEditClick} startIcon={<EditIcon />} style={{marginBottom: '10px'}}>
                    Edit
                </Button>

                <Typography variant="h6" fontWeight="bold">
                    Booking ID : {editBookingID}
                </Typography>


                <Grid container spacing={2} rowSpacing={2}>
                    <Grid item xs="12" lg="4">
                    <FormControl fullWidth>
                            <FormControl style={{ marginBottom: '20px', marginTop: '20px' }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DatePicker
                                    readOnly
                                    defaultValue={dayjs(new Date())}
                                    format={'DD/MM/YYYY'}
                                    label="Date Booking Made"
                                />
                            </LocalizationProvider>
                            </FormControl>
                            <FormControl style={{ marginBottom: '20px' }}>
                                <InputLabel>Guest Name</InputLabel>
                                <OutlinedInput
                                    readOnly
                                    label="Guest Name"
                                    value={currentBookingInfo.name || ''}
                                />
                            </FormControl>
                            <FormControl style={{ marginBottom: '20px' }}>
                                <InputLabel>Channel</InputLabel>
                                <Select
                                    readOnly
                                    value={currentBookingInfo._channel || 'Loading'}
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
                            <FormControl fullWidth>
                                <TextField
                                    id="outlined-multiline-static"
                                    label="Notes"
                                    multiline
                                    InputProps={{
                                        readOnly: true,
                                    }}
                                    rows={4}
                                    value={currentBookingInfo.notes || ''}
                                    variant="outlined"
                                />
                            </FormControl>
                    </FormControl>
                    </Grid>
                    <Grid item xs="12" lg="8">
                        <div style={{ display: 'flex' }}>
                            <Typography style={{ marginRight: '10px' }}>
                                <h3>Reservations</h3>
                            </Typography>
                        </div>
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
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {reservationInfoTable.length > 0 ? (
                                        reservationInfoTable.map((reservation, index) => (
                                            <TableRow key={index}>
                                                <TableCell>{reservation.roomId}</TableCell>
                                                <TableCell>{reservation.floor}</TableCell>
                                                <TableCell>{reservation.type}</TableCell>
                                                <TableCell>{dayjs(reservation.checkInDate).format('DD/MM/YYYY')}</TableCell>
                                                <TableCell>{dayjs(reservation.checkOutDate).format('DD/MM/YYYY')}</TableCell>
                                                <TableCell>{reservation.price}</TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={7} style={{ textAlign: 'center' }}>
                                                <Typography>No room selected.</Typography>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                        <TotalPrice reservations={reservationInfoTable}/>
                    </Grid>
                </Grid>
            </div>
        </Layout>
    );
}
