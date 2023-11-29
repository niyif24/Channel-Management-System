import {Layout} from "../Layout";
import '../../styles/dashboard.css'
import React from 'react';
import {Box, FormControl, MenuItem, Select, Tab, Tabs} from '@mui/material';
import {useNavigate} from "react-router-dom";

export function General({children}) {
    return (
        <div className="section-body-item">
            <DropDown/>
        </div>
    )
}

export function Table({children}) {
    return (
        <p> Table </p>
    )
}

export  function HTabs() {
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    let navigate = useNavigate();

    const handleNavigation = (path) => {
        navigate(path);
    };


    return (
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                <Tab label="General" onClick={() => handleNavigation('/dashboard/general')}/>
                <Tab label="Profitability" onClick={() => handleNavigation('/dashboard/profitability')}/>
                <Tab label="Feedback List" onClick={() => handleNavigation('/dashboard/feedbacklist')}/>
                <Tab label="Feedback Metrics" onClick={() => handleNavigation('/')}/>
            </Tabs>
        </Box>
    );
}
export function DropDown() {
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
                <div className="section-body-items">
                    {children}
                </div>
            </div>
        </Layout>
    )
}