import {Layout} from "../Layout"
import React, {useEffect} from 'react';
import {Select, MenuItem, FormControl, InputLabel, Typography} from '@mui/material';
import CalendarScheduler from "./CalendarScheduler";
import axios from "axios";
import serverUrl from "../../config/host";

function DropDownMenus() {
    const [timespan, setValueTime] = React.useState('');
    const [filterFloor, setValueFloor] = React.useState('');
    const [filterRoom, setValueRoom] = React.useState('');

    const getValueTime = (event) => {
        setValueTime(event.target.value);
    };
    const getValueFilterFloor = (event) => {
        setValueFloor(event.target.value);
    };
    const getValueFilterRoom = (event) => {
        setValueRoom(event.target.value);
    };

    return (
        <div>
            <FormControl>
                <InputLabel id="calender_dropdown">Timeframe</InputLabel>
                <Select
                    value={timespan}
                    label="Timeframe"
                    onChange={getValueTime}
                    sx = {{
                        // marginTop: 5,
                        width: 200,
                    }}
                >
                    <MenuItem value={"Option 1"}>1 Day</MenuItem>
                    <MenuItem value={"Option 2"}>7 Days</MenuItem>
                    <MenuItem value={"Option 3"}>14 Days</MenuItem>
                </Select>
            </FormControl>
            <FormControl>
                <InputLabel id="filterFloor_dropdown"> Filter (Floor) </InputLabel>
                <Select
                    value={filterFloor}
                    label="Filter (Floor)"
                    onChange={getValueFilterFloor}
                    sx = {{
                        // marginTop: 5,
                        width: 200,
                    }}
                >
                    <MenuItem value={"FloorG"}>Floor G</MenuItem>
                    <MenuItem value={"Floor1"}>Floor 1</MenuItem>
                    <MenuItem value={"Floor2"}>Floor 2</MenuItem>
                </Select>
            </FormControl>
            <FormControl>
                <InputLabel id="filterRoomType_dropdown"> Filter (Room) </InputLabel>
                <Select
                    value={filterRoom}
                    label="Filter (Room)"
                    onChange={getValueFilterRoom}
                    sx = {{
                        // marginTop: 5,
                        width: 200,
                    }}
                >
                    <MenuItem value={"Single"}>Single</MenuItem>
                    <MenuItem value={"Double"}>Double</MenuItem>
                    <MenuItem value={"Ensuite"}>Ensuite</MenuItem>
                </Select>
            </FormControl>
        </div>

    );
}


export function Calendar() {
    return (
        <Layout>
            <div className={"content"}>
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    Room Calendar
                </Typography>
                <CalendarScheduler/>
            </div>
        </Layout>
    )
}