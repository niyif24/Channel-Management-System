import {Layout} from "../Layout";
import {Button} from "@mui/material";
import React from "react";
import {useNavigate} from "react-router-dom";

export function AllBookings() {
    const navigate = useNavigate();
    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <Layout>
            <h1>All Bookings</h1>

            <Button className="tab" variant="outlined"
                    onClick={() => handleNavigation('/guest/view-guest')}>Back</Button>
        </Layout>
    )
}