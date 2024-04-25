import {Layout} from "../Layout";

import React, {useEffect, useState} from 'react';
import {Button, Typography} from '@mui/material';
import {DataGrid, GridColDef, GridToolbar} from '@mui/x-data-grid';
import {useNavigate} from "react-router-dom";
import axios from "axios";
import serverUrl from "../../config/host";

export function NewBooking() {
    const navigate = useNavigate();
    const handleNavigation = (path) => {
        navigate(path);
    };


    return (
        <Layout>
            <Typography
                variant="h4"
                fontWeight="bold"
                style={{ margin: "25px 0px 25px 0px" }}
            >
                Attach Guest
            </Typography>

            <GuestList/>

            <Button className="tab" variant="outlined"
                    onClick={() => handleNavigation('/CreateBooking')}>Attach Guest</Button>


        </Layout>
    )
}



export function GuestList() {
    const updateSelection = (selectionInput) => {
        localStorage.setItem('attachGuestName',selectionInput.row.name.toString());
        localStorage.setItem('guestId', selectionInput.row.id.toString());
        console.log(selectionInput.id);
        console.log(selectionInput.row.name);
    };
    const navigate = useNavigate();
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
        { field: "notes", headerName: "Notes", width: 300 },
    ];
    const broadcastID = (id) => {
        localStorage.setItem("guestIdRow", id.toString());
        console.log(id);
    };

    const getAllGuests = () => {
        console.log("Fetching bookings...");
        axios
            .get(serverUrl + "/api/guests")
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {
                    console.log(res.data);
                    const transformedData = res.data.map((booking) => ({
                        id: booking.guest_id,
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

    useEffect(() => {
        getAllGuests();
    }, []);

    return (
        <div style={{height: "75%", width: "100%"}}>
            <DataGrid
                rows={dataRows}
                columns={dataColumns}
                initialState={{
                    pagination: {
                        paginationModel: {page: 0, pageSize: 9},
                    },
                }}
                disableColumnSelector
                disableDensitySelector
                slots={{toolbar: GridToolbar}}
                slotProps={{
                    toolbar: {
                        showQuickFilter: true,
                    },
                }}
                selection={true}
                disableMultipleSelection={true}
                onRowClick={updateSelection}
            />
        </div>
    )
}















