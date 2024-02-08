import React, {useState} from "react";
import {Layout} from "../Layout";
import dayjs from 'dayjs';
import {
    Button,
    FormControl,
    Grid,
    InputAdornment,
    InputLabel,
    MenuItem,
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
import {AddRoomDialog} from "./AddRoomDialog";

export function CreateBooking() {
    const navigate = useNavigate();
    const [addRoomsData, setAddRoomsData] = useState([]);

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

    const handleAddRoom = (row) => {
        setAddRoomsData(prevData => [...prevData, {
            id: row.id,
            floor: row.floor,
            type: row.type,
            checkInDate: row.checkInDate,
            checkOutDate: row.checkOutDate,
            price: row.price,
            status: row.status,
        }]);
        setOpen(false);
    };


    return (
        <Layout>
            <div style={{ margin: '0 20px 20px 20px' }}>
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    Create Booking
                </Typography>
                <Grid container spacing={2} rowSpacing={2}>
                    <Grid item xs={4}>
                        <FormControl fullWidth>
                            <Grid container spacing={0} alignItems="center" style={{marginBottom: '20px'}}>
                                <Grid item xs={7} justify="center">
                                    <TextField
                                        id="outlined-read-only-input"
                                        label="Guest Name"
                                        defaultValue="John Doe"
                                        InputProps={{
                                            readOnly: true,
                                        }}
                                        margin="dense"
                                    />
                                </Grid>
                                <Grid item xs={5} justify="center">
                                    <Button variant="outlined" onClick={handleAttachGuest} margin="dense" startIcon={<PersonAddIcon />}>
                                        Attach Guest
                                    </Button>
                                </Grid>
                            </Grid>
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
                                    label="Source"
                                    defaultValue="0"
                                >
                                    <MenuItem value={0}>Reception</MenuItem>
                                    <MenuItem value={1}>AirBnb</MenuItem>
                                    <MenuItem value={2}>Booking.com</MenuItem>
                                    <MenuItem value={3}>Telephone</MenuItem>
                                </Select>
                            </FormControl>
                            <TotalPrice roomsData={addRoomsData} />
                        </FormControl>
                    </Grid>

                    <Grid item xs="8">
                        <FormControl fullWidth>
                            <RoomTable roomsData={addRoomsData} style={{marginBottom: '10px'}}/>
                            <Button variant="outlined" onClick={handleOpenDialog} startIcon={<QueueIcon />} style={{marginTop: '10px', marginBottom: '10px'}}>
                                Add Room
                            </Button>
                            <Button variant={"outlined"} color={"primary"} startIcon={<SaveIcon />} style={{marginBottom: '10px'}}>
                                Save
                            </Button>
                        </FormControl>
                    </Grid>
                </Grid>
                <AddRoomDialog open={open} handleClose={handleCloseDialog} handleAddRoom={handleAddRoom} />
            </div>
        </Layout>
    );
}

const TotalPrice = ({ roomsData }) => {
    // Calculate total price based on room data
    const totalPrice = roomsData.reduce((sum, room) => sum + room.price, 0);
    return (
        <FormControl fullWidth>
            <TextField
                id="outlined-read-only-input"
                label="Total Price"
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

const RoomTable = ({ roomsData }) => {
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
                                    <Button margin="dense" onClick={() => {}} startIcon={<DeleteIcon />}>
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
