import { Layout } from "../Layout";
import {List, Button, ListItem, TextField, Select, MenuItem, DatePicker, FormControl} from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import '../../styles/sidebar.css';
import '../../styles/styles.css';

export function Booking() {
    const navigate = useNavigate();

    // Define dummy data for the source dropdown
    const sourceOptions = ["Option 1", "Option 2", "Option 3"];

    return (
        <Layout>
            <h1>Booking Search</h1>

            {/* Create text boxes and dropdowns for each field */}
            <div>
                <TextField label="Reference" type={"number"} variant="outlined" margin="dense" />
                <TextField label="Name" variant="outlined" margin="dense" />
                <TextField label="Telephone" type={"number"} variant="outlined" margin="dense" />
                <TextField label="Email" variant="outlined" margin="dense" />

                {/* Dropdown for Source */}
                <FormControl sx= {{
                    maxWidth: 223,
                    width: "100%",
                    marginTop: "8px",
                    marginBottom: "4px"
                }}>
                    <Select
                        label="Source"
                        variant="outlined"
                        margin="dense"
                        displayEmpty
                        defaultValue=""
                    >
                        <MenuItem value="" disabled>
                            Source
                        </MenuItem>
                        {sourceOptions.map((option, index) => (
                            <MenuItem key={index} value={option}>
                                {option}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                {/* Updated date option */}
                <FormControl sx={{
                    maxWidth: 223,
                    width: "100%",
                    marginTop: "8px",
                    marginBottom: "4px"
                }}>
                    <input type="date" name="calender"/>
                </FormControl>

                {/*/!* Dropdown for Date *!/*/}
                {/*<Select*/}
                {/*    label="Date"*/}
                {/*    variant="outlined"*/}
                {/*    margin="dense"*/}
                {/*    displayEmpty*/}
                {/*    defaultValue=""*/}
                {/*    style={{ width: "9.5%" }}*/}
                {/*>*/}
                {/*    <MenuItem value="" disabled>*/}
                {/*        Date*/}
                {/*    </MenuItem>*/}
                {/*    {sourceOptions.map((option, index) => (*/}
                {/*        <MenuItem key={index} value={option}>*/}
                {/*            {option}*/}
                {/*        </MenuItem>*/}
                {/*    ))}*/}
                {/*</Select>*/}
            </div>

            {/* Insert a table with specific fields */}
            <table border="1">
                <thead>
                <tr>
                    <th>Reference</th>
                    <th>Name</th>
                    <th>Telephone</th>
                    <th>Email</th>
                    <th>Source</th>
                    <th>Date</th>
                </tr>
                </thead>
                <tbody>
                {/* Table content goes here */}
                <tr>
                    <td>Reference Value</td>
                    <td>Name Value</td>
                    <td>Telephone Value</td>
                    <td>Email Value</td>
                    <td>Source Value</td>
                    <td>Date Value</td>
                </tr>
                {/* Add more rows as needed */}
                </tbody>
            </table>

            <Button variant="outlined" onClick={() => navigate('/CreateBooking')}>
                Create Booking
            </Button>
        </Layout>
    );
}

export function CreateBooking() {
    const navigate = useNavigate();
    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <Layout>
            <h1>Create booking</h1>

            <Button className="tab" variant="outlined"
                    onClick={() => handleNavigation('/CreateBooking')}>Back</Button>
        </Layout>
    )
}


