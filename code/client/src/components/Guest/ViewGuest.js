import {Layout} from "../Layout";
import {Button, Typography} from "@mui/material";
import React from "react";
import {useNavigate} from "react-router-dom";

export function ViewGuest() {
    const navigate = useNavigate();

    return (
        <Layout>
            <div className={"content"}>
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    View Guest
                </Typography>
            </div>
        </Layout>
    )
}