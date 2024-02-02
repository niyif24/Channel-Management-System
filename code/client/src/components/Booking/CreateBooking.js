import React from "react";
import {Layout} from "../Layout";
import {
    Box,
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
    TextField
} from "@mui/material";
import {LocalizationProvider} from '@mui/x-date-pickers';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs'
import {DatePicker} from "@mui/x-date-pickers/DatePicker";
import {useNavigate} from "react-router-dom";

const TotalPrice = ({ totalPrice }) => {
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
                        <TableCell>SlideDown (Checked In)</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {/*{roomsData.map((room) => (*/}
                        <TableRow key="">
                            <TableCell>0</TableCell>
                            <TableCell>1</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>4</TableCell>
                            <TableCell>600</TableCell>
                            <TableCell>
                                <Select defaultValue={0}>
                                    <MenuItem value={0}>Not Checked In</MenuItem>
                                    <MenuItem value={1}>Not Checked Out</MenuItem>
                                    <MenuItem value={2}>Checked Out</MenuItem>
                                </Select>
                            </TableCell>
                        </TableRow>
                    {/*))}*/}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
function RoomTypeSelect() {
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
                <MenuItem value={10}>Single</MenuItem>
                <MenuItem value={20}>Double</MenuItem>
                <MenuItem value={30}>Twin</MenuItem>
                <MenuItem value={40}>Family</MenuItem>
            </Select>
        </FormControl>
    );
}
export function CreateBooking() {
    const navigate = useNavigate();

    const handleAttachGuest = () => {
        // Navigate to 'Attach Guest' page
        navigate('/NewBooking');
    };

    return (
        <Layout>
            <h1>Create Booking</h1>
            <div>
                <h3>ID: </h3>
            </div>
            <Grid container spacing={3} rowSpacing={2}>
                <Grid item xs={4}>
                    <Box>{/* Button to navigate to 'Attach Guest' */}

                        <FormControl fullWidth>
                            <Grid container spacing={2} alignItems="center">
                                <Grid item xs={7}>
                                    <FormControl fullWidth>
                                        <TextField
                                            id="outlined-read-only-input"
                                            label="Guest Name"
                                            defaultValue="John Doe"
                                            InputProps={{
                                                readOnly: true,
                                            }}
                                            margin="dense"
                                        />
                                    </FormControl>
                                </Grid>
                                <Grid item xs={5}>
                                    <FormControl fullWidth>
                                        <Button variant="outlined" onClick={handleAttachGuest} margin="normal">
                                            Attach Guest
                                        </Button>
                                    </FormControl>
                                </Grid>
                            </Grid>
                            <FormControl margin="normal">
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DatePicker label="Date Booking Made" />
                                </LocalizationProvider>
                            </FormControl>
                            <FormControl fullWidth>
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
                            <TotalPrice totalPrice={100} />
                        </FormControl>
                    </Box>
                </Grid>

                <Grid item xs="auto">
                    <RoomTable roomsData={[]} />
                </Grid>
            </Grid>
        </Layout>
    );
}
