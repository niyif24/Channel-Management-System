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

    function handleClick() {
        navigate('/CreateBooking');
    }

    return (
        <Layout>
            <div style={{ margin: '0 20px 20px 20px' }}>
                {/* Insert a title for the page */}
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    Booking Search
                </Typography>

                {/* Insert a search component */}
                <SearchComponent />

                {/* Insert a table with specific fields */}
                <DataTable rows={dataRows} columns={dataColumns} />

                {/* Create buttons for navigation */}
                <div style={{ marginTop: '25px' }}>
                    <Button variant="outlined" color="primary" startIcon={<AddIcon />} onClick={handleClick}>
                        Create Booking
                    </Button>
                </div>
            </div>
        </Layout>
    );
}

const DropDown = () => {
    return (
        <FormControl style={{ width: '150px' }}>
            <InputLabel id="source-label">Source</InputLabel>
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
    );
};

/**
 * The search component for booking search.
 * TODO: Implement search functionality using this component
 * @returns {JSX.Element}
 * @constructor
 */
export const SearchComponent = () => {
    return (
        <Paper style={{ padding: '20px', display: 'flex', flexDirection: 'row', gap: '10px', marginBottom: '20px'}}>
            <TextField label="Reference" variant="standard" margin="dense" style={{ width: '100px' }} />
            <TextField label="Name" variant="standard" margin="dense" style={{ width: '150px' }} />
            <TextField label="Telephone" variant="standard" margin="dense" style={{ width: '150px' }} />
            <TextField label="Email" variant="standard" margin="dense" style={{ width: '200px' }} />

            {/* Dropdown for Source */}
            <DropDown margin="dense" />

            {/* Datepicker for Search */}
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker label="Date in" style={{ width: '160px' }} />
                <DatePicker label="Date Out" style={{ width: '160px' }} />
            </LocalizationProvider>

            {/* Create an icon button with the Search icon */}
            <IconButton variant="outlined">
                <SearchIcon />
            </IconButton>
        </Paper>
    );
};


