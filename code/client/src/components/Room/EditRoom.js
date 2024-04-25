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

export function EditRoom() {
    const navigate = useNavigate();
    const [editRoomID, setEditRoomID] = useState(-1);

    const handleUpdateFloor = (event) => {
        const requiredData = {
            id: currentBookingInfo.id,
            status: currentBookingInfo.status,
            floor: event.target.value,
            ppn: currentBookingInfo.ppn,
            room_type: currentBookingInfo.room_type,

        };
        setCurrentBookingInfo(requiredData);
        console.log(requiredData);
    };

    const handleUpdateStatus = (event) => {
        const requiredData = {
            id: currentBookingInfo.id,
            status: event.target.value,
            floor: currentBookingInfo.floor,
            ppn: currentBookingInfo.ppn,
            room_type: currentBookingInfo.room_type
        };
        setCurrentBookingInfo(requiredData);
    };

    const handleUpdatePPN = (event) => {
        if (event.target.value < 0 )
        {
            toast.error('Please select a price more than 0', { duration: 1000 });
        }else {
            const requiredData = {
                id: currentBookingInfo.id,
                status: currentBookingInfo.status,
                floor: currentBookingInfo.floor,
                ppn: event.target.value.slice(0,(event.target.value.indexOf("."))+ 3),
                room_type: currentBookingInfo.room_type,
            };
            setCurrentBookingInfo(requiredData);
        }
    };

    useEffect(() => {
        const fetchedID = localStorage.getItem("roomID");
        setEditRoomID(fetchedID);
        getRoomData();
    }, []);

    const handleSaveClick = () => {
        // Make a POST request to the backend to create a new booking
        console.log("Posting...");
        console.log(currentBookingInfo);

        const requiredData = {
            room_id: currentBookingInfo.id,
            room_type_id : currentBookingInfoUnMod.room_type_id,
            hotel_id : currentBookingInfoUnMod.hotel_id,
            room_status: currentBookingInfo.status,
            floor: currentBookingInfo.floor,
            price_per_night: currentBookingInfo.ppn,
        };
        console.log(requiredData);
        axios
            .put(serverUrl + "/api/rooms/edit/",requiredData)
            .then((res) => {
                // if get successful response from api call
                console.log(res.data);
                navigate(-1);
            })
            .catch((err) => {
                console.log(err);
            });

    };


    //Constant to store the info on left side of screen
    const [currentBookingInfo, setCurrentBookingInfo] = useState([]);
    const [currentBookingInfoUnMod, setCurrentBookingInfoUnMod] = useState([]);


    const handleBack = () => {
        navigate(-1);
    };

    const getRoomData = () => {
        console.log("Fetching current room ...");
        axios
            .get(serverUrl + "/api/rooms/" + localStorage.getItem("roomID"))
            .then((res) => {
                    console.log(res.data);
                    const transformedData = () => ({
                        id: res.data.room_id,
                        status: res.data.room_status,
                        floor: res.data.floor,
                        ppn: res.data.price_per_night,
                        room_type: res.data.room_type_name,
                    });
                    setCurrentBookingInfo(transformedData);
                const transformedDataUnUsed = () => ({
                    hotel_id: res.data.hotel_id,
                    room_id: res.data.room_id,
                    room_type_id: res.data.room_type_id,
                });
                setCurrentBookingInfoUnMod(transformedDataUnUsed);
                    console.log(transformedData);
            })
            .catch((err) => {
                console.log(err);
            });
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
                        Edit Room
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
                <Typography variant="h6" fontWeight="bold" style={{ marginBottom: "20px" }}>
                    Room ID : {editRoomID}
                </Typography>
                <Grid container spacing={2} rowSpacing={2}>
                    <Grid item xs={12} lg={4}>
                        <FormControl fullWidth>
                            <FormControl style={{ marginBottom: "20px" }}>
                                <InputLabel>Floor</InputLabel>
                                <OutlinedInput
                                    label="Floor"
                                    type = "number"
                                    value={currentBookingInfo.floor || ""}
                                    onChange = {handleUpdateFloor}
                                />
                            </FormControl>
                            <FormControl style={{ marginBottom: "20px" }}>
                                <InputLabel>Room Type</InputLabel>
                                <OutlinedInput
                                    label="Room Type"
                                    value={currentBookingInfo.room_type || ""}
                                    //onChange = {handleUpdateRoomType}
                                    disabled={true}
                                />
                            </FormControl>
                            <FormControl style={{ marginBottom: "20px" }}>
                                <InputLabel>Status</InputLabel>
                                <OutlinedInput
                                    label="Status"
                                    value={currentBookingInfo.status || ""}
                                    onChange = {handleUpdateStatus}
                                />
                            </FormControl>
                            <FormControl style={{ marginBottom: "20px" }}>
                                <InputLabel>Price Per Night</InputLabel>
                                <OutlinedInput
                                    label="Price per Night"
                                    type = "number"
                                    value={currentBookingInfo.ppn || ""}
                                    onChange = {handleUpdatePPN}
                                />
                            </FormControl>
                        </FormControl>
                    </Grid>
                </Grid>
            </div>
        </Layout>
    );
}
