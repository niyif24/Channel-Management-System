import React from "react";
import { Layout } from "../Layout";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export function CreateBooking() {
    const navigate = useNavigate();

    const handleAttachGuest = () => {
        // Navigate to 'Attach Guest' page
        navigate('/NewBooking');
    };

    return (
        <Layout>
            <h1>New Booking</h1>


            {/* Button to navigate to 'Attach Guest' */}
            <Button variant="outlined" onClick={handleAttachGuest}>
                Attach Guest
            </Button>
        </Layout>
    );
}
