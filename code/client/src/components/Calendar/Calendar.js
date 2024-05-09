import {Layout} from "../Layout"
import React from 'react';
import {Typography} from '@mui/material';
import CalendarScheduler from "./CalendarScheduler";

export function Calendar() {
    return (
        <Layout>

            <div style={{ margin: "0 20px 20px 20px"}}>
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    Room Calendar
                </Typography>
                <CalendarScheduler/>
            </div>
        </Layout>
    )
}
