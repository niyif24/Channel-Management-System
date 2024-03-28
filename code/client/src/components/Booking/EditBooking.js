import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {Layout} from "../Layout";
import dayjs from "dayjs";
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
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import SaveIcon from "@mui/icons-material/Save";
import QueueIcon from "@mui/icons-material/Queue";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import ArrowBackIcon from "@mui/icons-material/ArrowBackIosRounded";
import { AddReservationDialog } from "./AddReservationDialog";
import axios from "axios";
import serverUrl from "../../config/host";
import { GridColDef } from "@mui/x-data-grid";
import { format } from "date-fns";
import toast from "react-hot-toast";
import {EditReservationDialog} from "./EditReservationDialog";

// NOTES For Implementing save
// Reservations are stored in reservationInfoTable
// Booking details (updated as user updates the input boxes) are stored in currentBookingInfo

export function EditBooking() {
  const navigate = useNavigate();
  const [editBookingID, setEditBookingID] = useState(-1);
  let newId = 0;

  const handleAttachGuest = () => {
    // Navigate to 'Attach Guest' page
    navigate("/NewBooking");
  };

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const handleOpenAddDialog = () => {
    setOpenAdd(true);
  };

  const handleCloseAddDialog = () => {
    setOpenAdd(false);
  };

  const handleOpenEditDialog = (reservation) => {
    setSelectedReservation(reservation);
    setOpenEdit(true);
  }

  const handleCloseEditDialog = () => {
    setOpenEdit(false);
  }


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
    setOpenAdd(false);
  };

  const handleUpdateGuest = (event) => {
    const requiredData = {
      bookingID: currentBookingInfo.bookingID,
      _channel: currentBookingInfo._channel,
      notes: currentBookingInfo.notes,
      total_price: currentBookingInfo.total_price,
      name: event.target.value,
    };
    setCurrentBookingInfo(requiredData);
    console.log(requiredData);
  };
  const handleUpdateChannel = (event) => {
    const requiredData = {
      bookingID: currentBookingInfo.bookingID,
      _channel: event.target.value,
      notes: currentBookingInfo.notes,
      total_price: currentBookingInfo.total_price,
      name: currentBookingInfo.name,
    };
    setCurrentBookingInfo(requiredData);
    console.log(requiredData);
  };

  const handleUpdateNotes = (event) => {
    const requiredData = {
      bookingID: currentBookingInfo.bookingID,
      _channel: currentBookingInfo._channel,
      notes: event.target.value,
      total_price: currentBookingInfo.total_price,
      name: currentBookingInfo.name,
    };
    setCurrentBookingInfo(requiredData);
  };

  useEffect(() => {
    const fetchedID = localStorage.getItem("identification");
    setEditBookingID(fetchedID);
    getBookingPreEdit(fetchedID);
    updateReservationTable();
  }, []);

  const handleSaveClick = () => {
    // Make a POST request to the backend to create a new booking
    console.log("Posting...");
    console.log(currentBookingInfo);
    console.log(reservationInfoTable);
    const reservationInput = reservationInfoTable.map((rooms) => ({
      roomId: rooms.roomId,
      checkInDate: rooms.checkInDate,
      checkOutDate: rooms.checkOutDate,
    }));

    const requiredData = {
      bookingId: currentBookingInfo.bookingID,
      rooms: reservationInput,
      guestId: guestId,
      channel: currentBookingInfo._channel,
      notes: currentBookingInfo.notes,
    };
    console.log(requiredData);
    axios
      .put(serverUrl + "/api/bookings/edit", requiredData)
      .then((res) => {
        // if get successful response from api call
        console.log(res.data);
        navigate("/booking");
      })
      .catch((err) => {
        console.log(err);
      });

  };

  const handleAddReservation = (row) => {
    try {
      if (reservationInfoTable.length === 0)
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
    const duplicate = reservationInfoTable.map((item,index) => {
      if (item.roomId === row.roomId && item.floor === row.floor) {
        const startBooking = new Date(item.checkInDate);
        const endBooking = new Date(item.checkOutDate);
        const newStartBooking = new Date(row.checkInDate);
        const newEndBooking = new Date(row.checkOutDate);

        if ((newStartBooking >= startBooking && newStartBooking < endBooking) || (newEndBooking > startBooking && newEndBooking <= endBooking)) {
          setOpenAdd(false);
          toast.error("Add Room Unsuccessful - Date Overlap");
          throw new Error("Date overlap in booking");
        }
      }
    });

    // This Data will be used to display the rooms in the table
    setReservationInfoTable(prevData => [...prevData, {
      roomId: row.roomId,
      floor: row.floor,
      type: row.type,
      checkInDate: row.checkInDate,
      checkOutDate: row.checkOutDate,
      price: row.price,
      status: row.status,
    }]);

    setOpenAdd(false);
  };

  const handleEditReservation = (newReservation, oldReservation) => {
    // Update the reservation in the table
    console.log("Old Reservation: ", oldReservation);
    console.log("New Reservation: ", newReservation);
    const updatedReservations = reservationInfoTable.map((item) => {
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
          checkInDate: dayjs(newReservation.checkInDate).format('YYYY-MM-DD'),
          checkOutDate: dayjs(newReservation.checkOutDate).format('YYYY-MM-DD'),
          price: newReservation.price,
          status: newReservation.status,
        };
      } else {
        return item;
      }
    });
    setReservationInfoTable(updatedReservations);
  };

  const handleRemoveReservation = (row) => {
    // Remove the room from the table
    setReservationInfoTable(reservationInfoTable.filter((room) => !(room.roomId === row.roomId && room.checkInDate === row.checkInDate && room.checkOutDate === row.checkOutDate)));
  };

  //Constant to store the info on left side of screen
  const [currentBookingInfo, setCurrentBookingInfo] = useState([]);
  const [guestId, setGuestId] = useState([]);
  const [reservationInfoTable, setReservationInfoTable] = useState([]);
  const dataColumns: GridColDef[] = [
    { field: "roomId", headerName: "RoomID", width: 150 },
    { field: "floor", headerName: "Floor", width: 150 },
    { field: "type", headerName: "Type", width: 150 },
    { field: "checkInDate", headerName: "CheckInDate", width: 150 },
    { field: "checkOutDate", headerName: "CheckoutDate", width: 150 },
    { field: "price", headerName: "Price", width: 200 },
    { field: "status", headerName: "Status", width: 120 },
  ];
  // API call to fetch data
  const getBookingPreEdit = (id) => {
    console.log("Fetching Booking & reservation ...");
    axios
      .get(serverUrl + "/api/bookings/bookingDetails/" + id)
      .then((returnData) => {
        const requiredData = () => ({
          bookingID: returnData.data.booking_id,
          _channel: capitalize(returnData.data.channel),
          notes: returnData.data.notes,
          total_price: returnData.data.total_price,
          name: returnData.data.first_name + " " + returnData.data.last_name,
        });
        const transformedData = returnData.data.reservations.map((booking) => ({
          id: `${newId++}`,
          roomId: booking.room_id,
          floor: booking.room_floor,
          type: booking.room_type,
          checkInDate: format(new Date(booking.checkin_date), "yyyy-MM-dd"),
          checkOutDate: format(new Date(booking.checkout_date), "yyyy-MM-dd"),
          price: booking.price,
          status: booking.reservation_status,
        }));
        setReservationInfoTable(transformedData);
        setCurrentBookingInfo(requiredData);
        setGuestId(returnData.data.guest_id);
        console.log("ID " + newId);
      });
  };

  const handleBack = () => {
    navigate(-1);
  };

  const [selectedReservation, setSelectedReservation] = useState(null); // Add state for selected reservation

  let counter = 0;
  return (
    <Layout>
      <div style={{ margin: "0 20px 20px 20px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            margin: "20px 0px 20px 0px",
          }}
        >
          <IconButton variant={"outlined"} onClick={handleBack}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h4" fontWeight="bold">
            Edit Booking
          </Typography>
        </div>

        <Button
          variant={"contained"}
          color={"primary"}
          onClick={handleSaveClick}
          startIcon={<SaveIcon />}
          style={{ marginBottom: "10px" }}
        >
          Save
        </Button>
        <Typography variant="h6" fontWeight="bold">
          Booking ID : {editBookingID}
        </Typography>
        {/*TODO: Pass the guest id to this page from the 'Attach Guest' page*/}
        <Grid container spacing={2} rowSpacing={2}>
          <Grid item md={12} lg={4}>
            <FormControl fullWidth>
              <FormControl style={{ marginBottom: "20px", marginTop: "20px" }}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    readOnly
                    defaultValue={dayjs(new Date())}
                    format={"DD/MM/YYYY"}
                    label="Date Booking Made"
                  />
                </LocalizationProvider>
              </FormControl>
              <FormControl style={{ marginBottom: "20px" }}>
                <InputLabel>Guest Name</InputLabel>
                <OutlinedInput
                  label="Guest Name"
                  value={currentBookingInfo.name || ""}
                  onChange={handleUpdateGuest}
                />
              </FormControl>
              <FormControl style={{ marginBottom: "20px" }}>
                <InputLabel>Channel</InputLabel>
                <Select
                  value={currentBookingInfo._channel || "Loading"}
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
              <FormControl fullWidth style={{ marginBottom: "20px" }}>
                <TextField
                  id="outlined-multiline-static"
                  label="Notes"
                  multiline
                  rows={4}
                  value={currentBookingInfo.notes || ""}
                  variant="outlined"
                  onChange={handleUpdateNotes}
                />
              </FormControl>
            </FormControl>
          </Grid>
          <Grid item md={12} lg={8}>
            <div style={{ display: "flex" }}>
              <Typography style={{ marginRight: "10px" }}>
                <h3>Reservations</h3>
              </Typography>
              <Button
                variant="text"
                onClick={handleOpenAddDialog}
                startIcon={<QueueIcon />}
              >
                Add Reservation
              </Button>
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
                    <TableCell>Actions</TableCell>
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
                            <TableCell>
                              <IconButton onClick={() => handleOpenEditDialog(reservation)} color={'primary'} style={{marginRight: '5px'}}>
                                <EditIcon />
                              </IconButton>
                              <IconButton onClick={() => {handleRemoveReservation(reservation)}} color={'primary'}>
                                <DeleteIcon />
                              </IconButton>
                            </TableCell>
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
            <FormControl fullWidth>
              <FormControl fullWidth>
                <TextField
                  id="outlined-read-only-input"
                  label="Total Price"
                  value={currentBookingInfo.total_price}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position="start">£</InputAdornment>
                    ),
                  }}
                  variant="standard"
                  margin="dense"
                />
              </FormControl>
            </FormControl>
          </Grid>
        </Grid>
        <AddReservationDialog
          open={openAdd}
          handleClose={handleCloseAddDialog}
          handleAddRoom={handleAddReservation}
        />
        {selectedReservation && (
            <EditReservationDialog
                open={openEdit}
                handleClose={handleCloseEditDialog}
                handleEditReservation={handleEditReservation}
                reservationToEdit={{
                  roomId: selectedReservation.roomId,
                  checkInDate: dayjs(new Date(selectedReservation.checkInDate)),
                  checkOutDate: dayjs(new Date(selectedReservation.checkOutDate)),
                  roomTypeId: selectedReservation.type,
                  floor: selectedReservation.floor
                }}
            />
        )}
      </div>
    </Layout>
  );
}
