import {Layout} from "../Layout";

import React from 'react';
import {Select, MenuItem, FormControl, InputLabel, TextField, Button, Link, Typography} from '@mui/material';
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

export function Guest() {
    const navigate = useNavigate();
    const handleNavigation = (path) => {
        navigate(path);
    };

    const columns: GridColDef[] = [
        { field: 'name', headerName: 'Name', width: 200,
            renderCell: (params) => {
                return <Link href={`guest/view-guest/`}>{params.row.name}</Link>
                // return <Link href={`guest/view-guest/${params.row.id}`}>{params.row.name}</Link>
            }
        },
        { field: 'email', headerName: 'Email', width: 200 },
        { field: 'telephone',headerName: 'Telephone', width: 200 },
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
        { id: 1, name: 'Johnny Johnson', email: 'example@email.com', telephone: '555-5555 5555', recent_booking: 'link', source: 'Booking.com', uid: 1},
        { id: 2, name: 'Ben Benson', email: 'example@email.com', telephone: '555-5555 5555', recent_booking: 'link', source: 'Airbnb', uid: 2},
        { id: 3, name: 'Abu bin Ali', email: 'example@email.com', telephone: '555-5555 5555', recent_booking: 'link', source: 'Agoda', uid: 3},
        { id: 4, name: 'Bulat bin Leper', email: 'example@email.com', telephone: '555-5555 5555', recent_booking: 'link', source: 'Airbnb', uid: 4},
    ];


    return (
        <Layout>
            <div className={"content"}>
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    Guest Search
                </Typography>

                <div>
                    <TextField label="Name" variant="outlined" margin="dense"
                               style={{
                                   width: "calc((100% - 4px * 3) / 4)",
                                   minWidth: 150,
                                   paddingRight: 4
                               }}/>
                    <TextField label="Telephone" type={"number"} variant="outlined" margin="dense"
                               style={{
                                   width: "calc((100% - 4px * 3) / 4)",
                                   minWidth: 150,
                                   paddingRight: 4
                               }}/>
                    <TextField label="Email" type={"email"} variant="outlined" margin="dense"
                               style={{
                                   width: "calc((100% - 4px * 3) / 4)",
                                   minWidth: 150,
                                   paddingRight: 4
                               }}/>
                    <FormControl sx={{
                        width: "calc((100% - 4px * 3) / 4)",
                        minWidth: 150,
                        marginTop: "8px",
                        marginBottom: "4px"
                    }}>
                        <SourceDropDown/>
                    </FormControl>
                </div>

                <div>
                    <FormControl sx={{
                        width: "100%",
                        height: 200,
                        marginTop: "8px",
                        marginBottom: "4px",
                    }}>
                        <DataGrid
                            rows={rows}
                            columns={columns}
                            initialState={{
                                pagination: {
                                    paginationModel: { page: 0, pageSize: 10},
                                },
                            }}
                            pageSizeOptions={[5, 10]}
                            checkboxSelection
                        />
                    </FormControl>
                </div>

                <div>
                    <Button className="tab" variant="outlined"
                            onClick={() => handleNavigation('/guest/create-guest')}
                            style={{
                                width: "calc((100% - 20px * 2) / 3)",
                                minWidth: 150,
                                marginRight: 20,
                                marginTop: "8px",
                                marginBottom: "4px"
                            }}>Create Guest</Button>
                    <Button className="tab" variant="outlined"
                            onClick={() => handleNavigation('/guest/edit-guest')}
                            style={{
                                width: "calc((100% - 20px * 2) / 3)",
                                minWidth: 150,
                                marginRight: 20,
                                marginTop: "8px",
                                marginBottom: "4px"
                            }}>Edit Guest</Button>
                    <Button className="tab" variant="outlined"
                            onClick={() => handleNavigation('/guest/edit-guest')}
                            style={{
                                width: "calc((100% - 20px * 2) / 3)",
                                minWidth: 150,
                                marginTop: "8px",
                                marginBottom: "4px"
                            }}>Merge Guest</Button>
                </div>
            </div>
        </Layout>
    )
}