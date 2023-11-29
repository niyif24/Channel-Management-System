import {Layout} from "../Layout";
import '../../styles/dashboard.css'
import React from 'react';
import {Box, FormControl, MenuItem, Select, Tab, Tabs} from '@mui/material';

export default function HTabs() {
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                <Tab label="General" />
                <Tab label="Profitability" />
                <Tab label="Feedback List" />
                <Tab label="Feedback Metrics" />
            </Tabs>
        </Box>
    );
}
function DropDown() {
    const [value, setValue] = React.useState('');
    const handleChange = (event) => {
        setValue(event.target.value);
    };
    return (
        <FormControl fullWidth>
            {/*<InputLabel id="demo-simple-select-label">Time</InputLabel>*/}
            <Select
                // labelId="demo-simple-select-label"
                // id="demo-simple-select"
                value={value}
                // label="Age"
                onChange={handleChange}
            >
                <MenuItem value={1}>Last 24 Hours</MenuItem>
                <MenuItem value={7}>Last Week</MenuItem>
                <MenuItem value={30}>Last 30 Days</MenuItem>
            </Select>
        </FormControl>
    );
}
export function Dashboard({children}) {
    return (
        <Layout>
            <div className="section-title">
                <h1> Dashboard </h1>
            </div>
            <div className="section-body">
                <div className="section-body-header">
                    <HTabs />
                </div>
                <div className="section-body-item">
                    <DropDown />
                </div>
                <div className="section-body-items">
                    {children}
                </div>
            </div>
        </Layout>
    )
}