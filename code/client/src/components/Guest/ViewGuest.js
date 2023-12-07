import {Layout} from "../Layout";
import {Button} from "@mui/material";
import React from "react";
import {useNavigate} from "react-router-dom";

export function ViewGuest() {
    const navigate = useNavigate();
    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <Layout>
            <h1>View Guest</h1>

            <Button className="tab" variant="outlined"
                    onClick={() => handleNavigation('/guest/all-bookings')}>All Bookings</Button>
            <Button className="tab" variant="outlined"
                    onClick={() => handleNavigation('/guest/edit-guest')}>Edit Guest</Button>
        </Layout>
    )
}