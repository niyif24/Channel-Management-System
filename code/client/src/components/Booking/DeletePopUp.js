import React, {useState} from "react";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle} from "@mui/material";

export default function AlertDialogFunc (props){
    const [openPopUp, setOpenPopup] = props;
    return (
        <Dialog
            open={openPopUp}>
            <DialogTitle>{"Confirm deletion of record"}</DialogTitle>
            <DialogContent>Do you want to permanently delete .. </DialogContent>
        </Dialog>
    );
}