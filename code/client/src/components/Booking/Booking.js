import React from "react";
import {useNavigate} from "react-router-dom";
import {DataTable} from "../DataTable";
import {Layout} from "../Layout";
import {
    Button,
    FormControl,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    TextField,
    Typography
} from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import {GridColDef, GridRowParams} from "@mui/x-data-grid";
import {LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import {DatePicker} from "@mui/x-date-pickers/DatePicker";
import SearchIcon from "@mui/icons-material/Search";

/**
 * TODO: Rows for booking search table should be fetched from backend
 */
const dataRows = [];

for (let i = 1; i <= 20; i++) {
    dataRows.push({
        id: i,
        reference: `Ref-${i}`,
        name: `Person ${i}`,
        telephone: `555-${i}789`,
        email: `person${i}@example.com`,
        source: 'Generated',
        date: '20/01/2021', // Adjust the date as needed
    });
}

/**
 * Define the columns for the booking search table
 * TODO: Edit and Delete actions should be implemented
 * @type {[{headerName: string, field: string, width: number},{headerName: string, field: string, width: number},{headerName: string, field: string, width: number},{headerName: string, field: string, width: number},{headerName: string, field: string, width: number},null,null,null]}
 */

const dataColumns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'reference', headerName: 'Reference', width: 150 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'telephone', headerName: 'Telephone', width: 150 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'source', headerName: 'Source', width: 120 },
    { field: 'date', headerName: 'Date', width: 120  },
    {
        field: 'actions',
        type: 'actions',
        headerName: 'Actions',
        width: 200,
        getActions: (params: GridRowParams) => [
            <Button
                variant="text"
                startIcon={<EditIcon />}
                onClick={()=>{}}
                style={{ marginRight: '5px' }}
            >
                Edit
            </Button>,
            <Button
                variant="text"
                onClick={()=>{}}
                startIcon={<DeleteIcon />}
            >
                Delete
            </Button>,
        ]
    },
];

/**
 * The `main` function for booking search
 * Basic in-line styles are temporarily used
 * @returns {JSX.Element}
 * @constructor
 */
export function Booking() {
    const navigate = useNavigate();

    // Define dummy data for the source dropdown
    const sourceOptions = ["Option 1", "Option 2", "Option 3"];

    return (
        <Layout>
            <div className={"content"}>
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    Booking Search
                </Typography>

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
                <DataTable rows={dataRows} columns={dataColumns} />

                <Button variant="outlined" onClick={() => navigate('/CreateBooking')}>
                    Create Booking
                </Button>
            </div>

        </Layout>
    );
}


