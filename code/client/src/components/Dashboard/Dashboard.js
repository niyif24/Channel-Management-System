import {Layout} from "../Layout";
import '../../styles/dashboard.css'
import React from 'react';
import {Box, FormControl, Grid, MenuItem, Paper, Select, styled, Tab, Tabs} from '@mui/material';
import {useNavigate} from "react-router-dom";

export function Table({children}) {
    return (
        <p> Table </p>
    )
}
const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(2),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));
export function Charts() {
    return (
        <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
            <Grid item xs={6}>
                <Item>Chart 1 Here</Item>
            </Grid>
            <Grid item xs={6}>
                <Item>Chart 2 Here</Item>
            </Grid>
            <Grid item xs={6}>
                <Item>Chart 3 Here</Item>
            </Grid>
            <Grid item xs={6}>
                <Item>Chart 4 Here</Item>
            </Grid>
        </Grid>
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