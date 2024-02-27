import {Layout} from "../Layout";
import {Button, Typography} from "@mui/material";
import React from "react";
import {useNavigate} from "react-router-dom";

export function EditGuest() {
    const navigate = useNavigate();
    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <Layout>
            <div className={"content"}>
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    Edit Guest
                </Typography>

                <Button className="tab" variant="outlined"
                        onClick={() => handleNavigation('/guest/view-guest')}>Back</Button>
            </div>
        </Layout>
    )
}