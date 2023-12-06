import {Layout} from "../Layout";

import React, {useState} from 'react';
import Select from '@mui/material/Select';
import {DataGrid, GridColDef, GridValueGetterParams} from '@mui/x-data-grid';
import {Button} from "@mui/material";
import {useNavigate} from "react-router-dom";

import {CreateRoom} from "./CreateRoom";
//import {ViewRoom} from "./ViewRoom";



export function Dropdown({children}) {
    const [value, setValue] = useState('');

    const handleChange = (event) => {
        setValue(event.target.value);
    };

    return (
        <Select value={value} onChange={handleChange}>
            {children}
        </Select>
    );
}



const columns: GridColDef[] = [
    { field: 'room', headerName: 'Room', width: 200 },
    { field: 'floor', headerName: 'Floor', width: 200 },
    { field: 'status', headerName: 'Status', width: 200 },
    { field: 'type', headerName: 'Type', width: 200 },
    { field: 'channel', headerName: 'Channel', width: 200 },
    // {
    //     field: 'age',
    //     headerName: 'Age',
    //     type: 'number',
    //     width: 90,
    // },
    // {
    //     field: 'fullName',
    //     headerName: 'Full name',
    //     description: 'This column has a value getter and is not sortable.',
    //     sortable: false,
    //     width: 160,
    //     valueGetter: (params: GridValueGetterParams) =>
    //         `${params.row.firstName || ''} ${params.row.lastName || ''}`,
    // },
];

const rows = [
    { id: 1, room: '1A', floor: '1', status: 'Available', type: 'Single', channel: 'Booking.com'},
    { id: 2, room: '2B', floor: '2', status: 'Available', type: 'Double', channel: 'Airbnb'},
    { id: 3, room: '3A', floor: '3', status: 'Available', type: 'Double', channel: 'Airbnb'},
    { id: 4, room: '3C', floor: '3', status: 'Available', type: 'Double', channel: 'Airbnb'},
];

export default function DataTable() {
    return (
        <div style={{ height: 300, width: '100%' }}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{
                    pagination: {
                        paginationModel: { page: 0, pageSize: 1 },
                    },
                }}
                pageSizeOptions={[5, 10]}
                checkboxSelection
            />
        </div>
    );
}


export function Room() {
    const navigate = useNavigate();

    const handleNavigation = (param) => {
        navigate(`/Room/${param}`);
};
    return (
        <Layout>
            <div className="section-body-container">
                <div className="title">
                    <h1> Rooms </h1>
                </div>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    initialState={{
                        pagination: {
                            paginationModel: { page: 0, pageSize: 5 },
                        },
                    }}
                    pageSizeOptions={[5, 10]}
                    checkboxSelection
                />
                <div>
                    <Button> Remove Room </Button>
                    <Button> Edit Room </Button>
                    <Button onClick={() => handleNavigation('CreateRoom')}> Create Room </Button>
                </div>
            </div>


        </Layout>
    )
}