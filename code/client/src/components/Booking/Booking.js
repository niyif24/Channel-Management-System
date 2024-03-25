import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {DataTable} from "../DataTable";
import {Layout} from "../Layout";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Typography} from "@mui/material";
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import {GridColDef, GridRowParams} from "@mui/x-data-grid";
import axios from "axios";
import serverUrl from "../../config/host";
import {format} from 'date-fns';

/**
 * The `main` function for booking search
 * Basic in-line styles are temporarily used
 * @returns {JSX.Element}
 * @constructor
 */
export function Booking({navigation}) {
    const [open, setOpenPopup] = useState(false);
    const navigate = useNavigate();
    const [deleteId, setDeleteId] = useState(-1);
    const [dataRows, setDataRows] = useState([]); // Step 2
    // Define dummy data for the source dropdown
    const sourceOptions = ["Option 1", "Option 2", "Option 3"];
    const dataColumns: GridColDef[] = [

        {field: 'bookingId', headerName: 'Booking ID', width: 150, renderCell: (params) => (
                <Button
                    variant="text"
                    onClick={() => {navigate('/ViewBooking'); broadcastID(params.id);}}
                >
                    {params.value}
                </Button>
            )},
        {field: 'dateBookingMade', headerName: 'Date Booking Made', width: 200},
        { field: 'name', headerName: 'Name', width: 150 },
        { field: 'telephone', headerName: 'Telephone', width: 150 },
        { field: 'email', headerName: 'Email', width: 300 },
        { field: 'channel', headerName: 'Channel', width: 120 },
        {
            field: 'actions',
            type: 'actions',
            headerName: 'Actions',
            width: 200,
            getActions: (params: GridRowParams) => [
                <IconButton
                    variant="text"
                    color="primary"
                    onClick={() => {navigate('/EditBooking'); broadcastID(params.id);}}
                    style={{ marginRight: '5px' }}
                >
                    <EditIcon />
                </IconButton>,
                <IconButton
                    variant="text"
                    color="primary"
                    onClick={()=>{setOpenPopup(true);console.log(params.id); setDeleteId(params.id)}}
                >
                    <DeleteIcon />
                </IconButton>
            ]
        },

    ];
    const broadcastID = (id) => {
        localStorage.setItem('identification',id.toString())
        console.log(id);
    };
    const getAllBookings = () => {
        console.log("Fetching bookings...");
        axios
            .get(serverUrl + "/api/bookings")
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {
                    console.log(res.data);
                    const transformedData = res.data.map(booking => ({
                        id: booking.booking_id, // Add an 'id' property based on 'booking_id'\
                        bookingId: booking.booking_id,
                        name: booking.first_name +" "+ booking.last_name,
                        telephone: booking.phone_number,
                        email: booking.email_address,
                        dateBookingMade: format(new Date(booking.date_booking_made), 'dd-MM-yyyy'),
                        channel: booking.channel,
                    }));
                    setDataRows(transformedData);
                } else {
                    console.error('Unexpected response structure:', res.data);
                    setDataRows([]);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };

    const deleteValue = () => {
        console.log("Deleting booking");
        console.log(deleteId);
        axios
            .delete(serverUrl + "/api/bookings/delete/"+deleteId)
            .then(r => getAllBookings())
        setOpenPopup(false);
    };
    const closePopup = () => {
        setOpenPopup(false);
    };

    useEffect(() => {
        getAllBookings();
    }, [dataRows]);

    return (
        <Layout>
            {/* Create text boxes and dropdowns for each field */}
            <div style={{ margin: '0 20px 20px 20px', height: "100%"}}>
                <Dialog
                    open={open}>
                    <DialogTitle>{"Confirm deletion of record"}</DialogTitle>
                    <DialogContent>Are you sure you want to permanently delete this Booking? </DialogContent>
                    <DialogActions>
                        <Button onClick = {deleteValue}> Yes </Button>
                        <Button onClick = {closePopup}> No </Button>
                    </DialogActions>


                </Dialog>
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    Booking Search
                </Typography>
                {/*<TextField label="Reference" type={"number"} variant="outlined" margin="dense"/>*/}
                {/*<TextField label="Name" variant="outlined" margin="dense"/>*/}
                {/*<TextField label="Telephone" type={"number"} variant="outlined" margin="dense"/>*/}
                {/*<TextField label="Email" variant="outlined" margin="dense"/>*/}

                {/*/!* Dropdown for Source *!/*/}
                {/*<FormControl sx= {{*/}
                {/*    maxWidth: 223,*/}
                {/*    width: "100%",*/}
                {/*    marginTop: "8px",*/}
                {/*    marginBottom: "4px",*/}
                {/*}}>*/}
                {/*    <InputLabel> Source </InputLabel>*/}
                {/*    <Select*/}
                {/*        label="Source"*/}
                {/*        variant="outlined"*/}
                {/*        margin="dense"*/}
                {/*        displayEmpty*/}
                {/*        defaultValue=""*/}
                {/*    >*/}
                {/*        {sourceOptions.map((option, index) => (*/}
                {/*            <MenuItem key={index} value={option}>*/}
                {/*                {option}*/}
                {/*            </MenuItem>*/}
                {/*        ))}*/}
                {/*    </Select>*/}
                {/*</FormControl>*/}

                {/*/!* Updated date option *!/*/}
                {/*<FormControl sx={{*/}
                {/*    maxWidth: 223,*/}
                {/*    width: "100%",*/}
                {/*    marginTop: "8px",*/}
                {/*    marginBottom: "8px",*/}
                {/*}}>*/}
                {/*    <LocalizationProvider dateAdapter={AdapterDayjs}>*/}
                {/*        <DatePicker*/}
                {/*            label="Date"*/}
                {/*            inputFormat="YYYY-MM-DD"*/}
                {/*            value={null}*/}
                {/*            onChange={() => {}}*/}
                {/*            renderInput={(params) => <TextField {...params} />}*/}
                {/*        />*/}
                {/*    </LocalizationProvider>*/}
                {/*</FormControl>*/}
                {/* Insert a table with specific fields */}
                <Button
                    startIcon={<AddRoundedIcon />}
                    variant="contained"
                    onClick={() => navigate('/CreateBooking')}
                    sx={{ marginBottom: '20px' }}
                >
                    Create Booking
                </Button>
                <DataTable
                    rows={dataRows}
                    columns={dataColumns}
                    getRowId={(row) => row.id} // Use 'booking_id' as the unique row identifier
                />
            </div>
        </Layout>
    );
}

export default Booking;