import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {Layout} from "../Layout";
import {
    Button,
    FormControl,
    Grid,
    IconButton,
    InputLabel,
    OutlinedInput,
    Typography,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBackIosRounded";
import axios from "axios";
import serverUrl from "../../config/host";
import toast from "react-hot-toast";
export function EditGuest() {
    const navigate = useNavigate();

        const handleUpdateName = (event) => {
            const requiredData = {
                id:currentGuestInfo.id,
                telephone: currentGuestInfo.telephone,
                email: currentGuestInfo.email,
                notes: currentGuestInfo.notes,
                first_name : event.target.value,
                last_name : currentGuestInfo.last_name,

            };
            setCurrentGuestInfo(requiredData);
            console.log(requiredData);
        };
    const handleUpdateLastName = (event) => {
        const requiredData = {
            id:currentGuestInfo.id,
            telephone: currentGuestInfo.telephone,
            email: currentGuestInfo.email,
            notes: currentGuestInfo.notes,
            first_name : currentGuestInfo.first_name,
            last_name : event.target.value,

        };
        setCurrentGuestInfo(requiredData);
        console.log(requiredData);
    };

    const handleUpdateTelephone = (event) => {
        const requiredData = {
            id:currentGuestInfo.id,
            telephone: event.target.value,
            email: currentGuestInfo.email,
            notes: currentGuestInfo.notes,
            first_name : currentGuestInfo.first_name,
            last_name : currentGuestInfo.last_name,

        };
        setCurrentGuestInfo(requiredData);
        console.log(requiredData);
    };
    const handleUpdateEmail = (event) => {
        const requiredData = {
            id:currentGuestInfo.id,
            telephone: currentGuestInfo.telephone,
            email: event.target.value,
            notes: currentGuestInfo.notes,
            first_name : currentGuestInfo.first_name,
            last_name : currentGuestInfo.last_name,

        };
        setCurrentGuestInfo(requiredData);
        console.log(requiredData);
    };
    const handleUpdateNotes = (event) => {
        const requiredData = {
            id:currentGuestInfo.id,
            telephone: currentGuestInfo.telephone,
            email: currentGuestInfo.email,
            notes: event.target.value,
            first_name : currentGuestInfo.first_name,
            last_name : currentGuestInfo.last_name,

        };
        setCurrentGuestInfo(requiredData);
        console.log(requiredData);
    };

        const [currentID,setCurrentID] = useState();
        const [currentGuestInfo,setCurrentGuestInfo] = useState([]);

        useEffect(() => {
            const fetchedValues = localStorage.getItem("editGuest");
            setCurrentID(fetchedValues);
            getGuestData(fetchedValues);
        }, []);

        const handleSaveClick = () => {
            // Make a POST request to the backend to create a new booking
            console.log("Posting...");

            const requiredData = {
                guest_id: currentGuestInfo.id,
                first_name : currentGuestInfo.first_name,
                last_name : currentGuestInfo.last_name,
                email_address: currentGuestInfo.email,
                phone_number: currentGuestInfo.telephone,
                notes : currentGuestInfo.notes,
            };
            axios
                .put(serverUrl + "/api/guests/edit/",requiredData)
                .then((res) => {
                    // if get successful response from api call
                    console.log(res.data);
                    navigate(-1);
                })
                .catch((err) => {
                    console.log(err);
                });

        };
    const getGuestData = (id) => {
        console.log("Fetching current room ...");
        axios
            .get(serverUrl + "/api/guests/" + id)
            .then((res) => {
                    console.log(res.data[0]);
                    const transformedData = () => ({
                        id: res.data[0].guest_id,
                        telephone: res.data[0].phone_number,
                        email: res.data[0].email_address,
                        notes: res.data[0].notes,
                        first_name : res.data[0].first_name,
                        last_name : res.data[0].last_name,
                    });
                    setCurrentGuestInfo(transformedData);
                    console.log(res.data.guest_id);
            })
            .catch((err) => {
                console.log(err);
            });
    }


        const handleBack = () => {
            navigate(-1);
        };

        return (
            <Layout>
                <div style={{ margin: "0 20px 20px 20px" }}>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            margin: "20px 0px 20px 0px",
                        }}
                    >
                        <IconButton variant={"outlined"} onClick={handleBack}>
                            <ArrowBackIcon />
                        </IconButton>
                        <Typography variant="h4" fontWeight="bold">
                            Edit Guest
                        </Typography>
                    </div>

                    <Button
                        variant={"contained"}
                        color={"primary"}
                        onClick={handleSaveClick}
                        startIcon={<SaveIcon />}
                        style={{ marginBottom: "10px" }}
                    >
                        Save
                    </Button>
                    <Typography variant="h6" fontWeight="bold">
                        Guest ID : {currentID}
                    </Typography>
                    <Grid container spacing={2} rowSpacing={2}>
                        <Grid item xs={12} lg={4}>
                            <FormControl fullWidth>
                                <FormControl style={{ marginBottom: "20px", marginTop: "20px" }}>
                                    <InputLabel>First name</InputLabel>
                                    <OutlinedInput
                                        label="FirstName"
                                        value={currentGuestInfo.first_name || ""}
                                        onChange = {handleUpdateName}
                                    />
                                </FormControl>
                                <FormControl style={{ marginBottom: "20px"}}>
                                    <InputLabel>Surname</InputLabel>
                                    <OutlinedInput
                                        label="LastName"
                                        value={currentGuestInfo.last_name || ""}
                                        onChange = {handleUpdateLastName}
                                    />
                                </FormControl>
                                <FormControl style={{ marginBottom: "20px"}}>
                                    <InputLabel>Telephone</InputLabel>
                                    <OutlinedInput
                                        label="Telephone"
                                        type = "tel"
                                        value={currentGuestInfo.telephone || ""}
                                        onChange = {handleUpdateTelephone}
                                    />
                                </FormControl>
                                <FormControl style={{ marginBottom: "20px"}}>
                                    <InputLabel>Email</InputLabel>
                                    <OutlinedInput
                                        label="Email"
                                        value={currentGuestInfo.email || ""}
                                        onChange = {handleUpdateEmail}
                                    />
                                </FormControl>
                                <FormControl style={{ marginBottom: "20px"}}>
                                    <InputLabel>Notes</InputLabel>
                                    <OutlinedInput
                                        label="Notes"
                                        value={currentGuestInfo.notes || ""}
                                        onChange = {handleUpdateNotes}
                                    />
                                </FormControl>
                            </FormControl>
                        </Grid>
                    </Grid>
                </div>
            </Layout>
        );
}