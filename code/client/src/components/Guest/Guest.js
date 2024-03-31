import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "../DataTable";
import { Layout } from "../Layout";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { GridColDef, GridRowParams } from "@mui/x-data-grid";
import axios from "axios";
import serverUrl from "../../config/host";
import { format } from "date-fns";

/**
 * The `main` function for booking search
 * Basic in-line styles are temporarily used
 * @returns {JSX.Element}
 * @constructor
 */
export function Guest() {
    const [open, setOpenPopup] = useState(false);
    const navigate = useNavigate();
    const [deleteValues, setDeleteValues] = useState([]);
    const [dataRows, setDataRows] = useState([]); // Step 2
    const dataColumns: GridColDef[] = [
        {
            field: "id",
            headerName: "Guest ID",
            width: 150,
            renderCell: (params) => (
                <Button
                    variant="text"
                    onClick={() => {
                        navigate("/guest/view-guest");
                        broadcastID(params.id);
                    }}
                >
                    {params.value}
                </Button>
            ),
        },
        { field: "first_name", headerName: "First Name", width: 150 },
        { field: "last_name", headerName: "Surname", width: 150 },
        { field: "telephone", headerName: "Telephone", width: 150 },
        { field: "email", headerName: "Email", width: 300 },
        { field: "notes", headerName: "Notes", width: 120 },
        {
            field: "actions",
            type: "actions",
            headerName: "Actions",
            width: 200,
            getActions: (params: GridRowParams) => [
                <IconButton
                    variant="text"
                    color="primary"
                    onClick={() => {
                        navigate('/guest/edit-guest');
                        const editData = {
                            guest_id : params.row.id,
                            first_name : params.row.first_name,
                            last_name : params.row.last_name,
                            email_address : params.row.email,
                            phone_number : params.row.telephone,
                            notes : params.row.notes,
                        }
                        broadcastValues(editData);
                    }}
                    style={{ marginRight: "5px" }}
                >
                    <EditIcon />
                </IconButton>,
                <IconButton
                    variant="text"
                    color="primary"
                    onClick={() => {
                        setOpenPopup(true);
                        const deleteData = {
                            guest_id : params.row.id,
                        }
                        setDeleteValues(deleteData);
                    }}
                >
                    <DeleteIcon />
                </IconButton>,
            ],
        },
    ];
    const broadcastID = (id) => {
        localStorage.setItem("guestID", id.toString());
        console.log(id);
    };
    const broadcastValues = (val_array) => {
        localStorage.setItem("editGuest", val_array);
        console.log(val_array);
    };
    const getAllGuests = () => {
        console.log("Fetching bookings...");
        axios
            .get(serverUrl + "/api/guests")
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {
                    console.log(res.data);
                    const transformedData = res.data.map((booking) => ({
                        id: booking.guest_id, // Add an 'id' property based on 'booking_id'\
                        name: booking.first_name + " " + booking.last_name,
                        telephone: booking.phone_number,
                        email: booking.email_address,
                        notes: booking.notes,
                        first_name : booking.first_name,
                        last_name : booking.last_name,
                    }));
                    setDataRows(transformedData);
                } else {
                    console.error("Unexpected response structure:", res.data);
                    setDataRows([]);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };

    const deleteValue = () => {
        console.log("Deleting booking");
        console.log(deleteValues.guest_id);
        axios
            .delete(serverUrl + "/api/guests/delete/" + deleteValues.guest_id)
            .then((r) => getAllGuests());
        setOpenPopup(false);
    };
    const closePopup = () => {
        setOpenPopup(false);
    };

    useEffect(() => {
        getAllGuests();
    }, []);

    return (
        <Layout>
            {/* Create text boxes and dropdowns for each field */}
            <div style={{ margin: "0 20px 20px 20px", height: "100%" }}>
                <Dialog open={open}>
                    <DialogTitle>{"Confirm deletion of record"}</DialogTitle>
                    <DialogContent>
                        Are you sure you want to permanently delete this Guest?{" "}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={deleteValue}> Yes </Button>
                        <Button onClick={closePopup}> No </Button>
                    </DialogActions>
                </Dialog>
                <Typography
                    variant="h4"
                    fontWeight="bold"
                    style={{ margin: "25px 0px 25px 0px" }}
                >
                    Booking Search
                </Typography>
                <DataTable
                    rows={dataRows}
                    columns={dataColumns}
                    getRowId={(row) => row.id} // Use 'booking_id' as the unique row identifier
                />
            </div>
        </Layout>
    );
}

export default Guest;
