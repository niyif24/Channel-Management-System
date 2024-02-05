import {Layout} from "../Layout";
import {
    Button,
    FormControl,
    IconButton,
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
    TextField,
    Typography
} from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import React from "react";
import {LocalizationProvider} from '@mui/x-date-pickers';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs'
import {DatePicker} from "@mui/x-date-pickers/DatePicker";
import {useNavigate} from "react-router-dom";
import '../../styles/sidebar.css';

const dataRows = [
    { id: 1, reference: 'Ref-123', name: 'John Doe', telephone: '555-1234', email: 'john.doe@example.com', source: 'Web', date: '2022-01-01' },
    { id: 2, reference: 'Ref-456', name: 'Jane Smith', telephone: '555-5678', email: 'jane.smith@example.com', source: 'Phone', date: '2022-02-01' },
    { id: 3, reference: 'Ref-789', name: 'Bob Johnson', telephone: '555-9876', email: 'bob.johnson@example.com', source: 'Email', date: '2022-03-01' },
    // Add more rows as needed
];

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
const DataTable = ({rows}) => {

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
                                <Button variant="text" style={{ marginRight:'5px'}}>Edit</Button>
                                <Button variant="text">Delete</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
const SearchComponent = () => {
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



export function Booking() {
    const navigate = useNavigate();

    // Define dummy data for the source dropdown
    const sourceOptions = ["Option 1", "Option 2", "Option 3"];

    return (
        <Layout>
            <Typography variant="h4" fontWeight="bold" style={{margin:'20px 0px 20px 0px'}}>
                Booking Search
            </Typography>
            <SearchComponent />

            {/* Insert a table with specific fields */}
            <DataTable rows={dataRows} />

            {/* Create buttons for navigation */}
            <div style={{ marginTop: '20px' }}>
                <Button variant="outlined" onClick={() => navigate('/CreateBooking')}>
                    Create Booking
                </Button>
            </div>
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


