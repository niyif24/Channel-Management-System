import {Layout} from "../Layout";
import {
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField
} from "@mui/material";
import React from "react";
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker} from "@mui/x-date-pickers/DatePicker";
import {useNavigate} from "react-router-dom";
import '../../styles/sidebar.css';
import dayjs from "dayjs";
const DropDown = () => {
    return (
        <FormControl fullWidth>
            <InputLabel id="source-label">Source</InputLabel>
            <Select
                label="Source"
                defaultValue="0"
                style={{ width: "9.5%" }}
            >
                <MenuItem value={0}>Other</MenuItem>
                <MenuItem value={10}>Option 1</MenuItem>
                <MenuItem value={20}>Option 2</MenuItem>
                <MenuItem value={30}>Option 3</MenuItem>
            </Select>
        </FormControl>
    );
};
const DataTable = () => {
    const rows = [
        { id: 1, reference: 'Reference Value', name: 'Name Value', telephone: 'Telephone Value', email: 'Email Value', source: 'Source Value', date: 'Date Value' },
        // Add more rows as needed
    ];

    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Reference</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Telephone</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Source</TableCell>
                        <TableCell>Date</TableCell>
                        <TableCell></TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row) => (
                        <TableRow key={row.id}>
                            <TableCell>{row.reference}</TableCell>
                            <TableCell>{row.name}</TableCell>
                            <TableCell>{row.telephone}</TableCell>
                            <TableCell>{row.email}</TableCell>
                            <TableCell>{row.source}</TableCell>
                            <TableCell>{row.date}</TableCell>
                            <TableCell>
                                <Button variant="outlined">Edit</Button>
                                <Button variant="outlined">Delete</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};


export function Booking() {
    const navigate = useNavigate();

    // Define dummy data for the source dropdown
    const sourceOptions = ["Option 1", "Option 2", "Option 3"];

    return (
        <Layout>
            <h1>Booking Search</h1>

            {/* Create text boxes and dropdowns for each field */}
            <div>
                <TextField label="Reference" variant="outlined" margin="dense" />
                <TextField label="Name" variant="outlined" margin="dense" />
                <TextField label="Telephone" variant="outlined" margin="dense" />
                <TextField label="Email" variant="outlined" margin="dense" />
                {/* Dropdown for Source */}
                <DropDown />
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker label="Date in"/>
                    <DatePicker label="Date Out" />
                </LocalizationProvider>
            </div>

            {/* Create a search button */}
            <Button variant="outlined">Search</Button>

            {/* Insert a table with specific fields */}
            <DataTable />

            {/* Create buttons for navigation */}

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


