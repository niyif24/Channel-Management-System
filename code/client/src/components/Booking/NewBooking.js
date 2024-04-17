import {Layout} from "../Layout";

import React, {useState} from 'react';
import {Select, MenuItem, FormControl, InputLabel, TextField, Button, Link} from '@mui/material';
import {DataGrid, GridColDef} from '@mui/x-data-grid';
import {useNavigate} from "react-router-dom";

function SourceDropDown() {
    const [value, setValue] = React.useState('');
    const handleChange = (event) => {
        setValue(event.target.value);
    };
    return (
        <FormControl>
            <InputLabel id="source_dropdown">Source</InputLabel>
            <Select
                labelId="source_dropdown"
                id="demo-simple-select"
                value={value}
                label="Source"
                onChange={handleChange}
            >
                <MenuItem value={"Booking.com"}>Booking.com</MenuItem>
                <MenuItem value={"Airbnb"}>Airbnb</MenuItem>
                <MenuItem value={"Agoda"}>Agoda</MenuItem>
            </Select>
        </FormControl>
    );
}

export function NewBooking() {
    const navigate = useNavigate();
    const handleNavigation = (path) => {
        navigate(path);
    };


    return (
        <Layout>
            <h1>Attach Guest</h1>

            <TextField label="Name" variant="outlined" margin="dense" />
            <TextField label="Telephone" variant="outlined" margin="dense" />
            <TextField label="Email" variant="outlined" margin="dense" />
            <SourceDropDown/>

            <GuestList/>

            <Button className="tab" variant="outlined"
                    onClick={() => handleNavigation('/CreateBooking')}>Attach Guest</Button>


        </Layout>
    )
}



export function GuestList() {
    const updateSelection = (selectionInput) => {
        localStorage.setItem('attachGuestName',selectionInput.row.name.toString())
        console.log(selectionInput.row.name)
    };
    const columns: GridColDef[] = [
        { field: 'name', headerName: 'Name', width: 200,
            renderCell: (params) => {
                return <Link href={`guest/view-guest/`}>{params.row.name}</Link>
                // return <Link href={`guest/view-guest/${params.row.id}`}>{params.row.name}</Link>
            }
        },
        { field: 'email', headerName: 'Email', width: 200 },
        { field: 'telephone', headerName: 'Telephone', width: 200 },
        { field: 'recent_booking', headerName: 'Recent Booking', width: 200,
            /*
            renderCell: (params) => {
                return <Link href={`INSERT_RECENT_BOOKING_URL`}>Link</Link>
            }
            */

        },
        { field: 'source', headerName: 'Source', width: 200 },
        { field: 'uid', headerName: 'UID', width: 200},

    ];

    const rows = [
        { id: 10, name: 'John Doe', email: 'john.doe@example.com', telephone: '123456789', recent_booking: 'link', source: 'Booking.com', uid: 1},
        { id: 11, name: 'Jane Smith', email: 'jane.smith@example.com', telephone: '987654321', recent_booking: 'link', source: 'Airbnb', uid: 2},
        { id: 12, name: 'Michael Johnson', email: 'michael.johnson@example.com', telephone: '456123789', recent_booking: 'link', source: 'Agoda', uid: 3},
        { id: 13, name: 'Sarah Williams', email: 'sarah.williams@example.com', telephone: '789456123', recent_booking: 'link', source: 'Airbnb', uid: 4},
    ];

    return (
        <div style={{ height: 250, width: '100%' }}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{
                    pagination: {
                        paginationModel: { page: 0, pageSize: 10},
                    },
                }}
                pageSizeOptions={[5, 10]}
                disableMultipleSelection={true}
                onRowClick={updateSelection}
            />
        </div>
    )
}















