import {Layout} from "../Layout";

import React, {useEffect, useState} from 'react';
import {Button, Tab, Tabs, Typography} from '@mui/material';
import {DataGrid, GridColDef, GridToolbar} from '@mui/x-data-grid';
import {useNavigate} from "react-router-dom";
import axios from "axios";
import serverUrl from "../../config/host";
import {CreateGuestFrag} from "../Guest/CreateGuest";
import toast from "react-hot-toast";

export function NewBooking() {
    const navigate = useNavigate();
    const handleNavigation = (path) => {
        navigate(path);
    }
    const [tabValue, setTabValue] = useState(0);
    const handleChange = (event, newValue) => {
        setTabValue(newValue);
    };
    const [currentGuestInfo,setCurrentGuestInfo] = useState({
        first_name: "",
        last_name: "",
        email: "",
        telephone: "",
        notes: "",
    });

    return (
        <Layout>
            <div style={{ margin: "0 20px 20px 20px"}}>
                <Typography variant="h4" fontWeight="bold" style={{ margin: "25px 0px 10px 0px" }}>
                    Attach Guest
                </Typography>

                <Tabs value={tabValue} onChange={handleChange} aria-label="guest tabs">
                    <Tab label="Existing Guest" />
                    <Tab label="New Guest" />
                </Tabs>
                <div style={{ margin: "10px 0px 10px 0px"}}>
                    {tabValue === 0 && <GuestList />}
                    {tabValue === 1 && <CreateGuestFrag currentGuestInfo={currentGuestInfo} setCurrentGuestInfo={setCurrentGuestInfo}/>}
                </div>
                <Button variant="outlined"
                        onClick={tabValue === 0 ? () => handleNavigation('/CreateBooking') : ()=>{attachNewGuest(currentGuestInfo, handleNavigation)}}
                >
                    {tabValue === 0 ? <div> Attach Existing Guest </div> : <div> Attach New Guest </div>}
                </Button>
            </div>
        </Layout>
    )
}

const attachNewGuest = (currentGuestInfo, handleNavigation) => {
    // Make a POST request to the backend to create a new booking
    console.log("Posting...");

    const requiredData = {
        firstName : currentGuestInfo.first_name,
        lastName : currentGuestInfo.last_name,
        emailAddress: currentGuestInfo.email,
        phoneNumber: currentGuestInfo.telephone,
        notes : currentGuestInfo.notes,
    };

    if (requiredData.firstName === "" || requiredData.lastName === "") {
        toast.error("Please fill in your first name and last name.");
        return;
    }
    if (requiredData.emailAddress === "" && requiredData.phoneNumber === "") {
        toast.error("Please fill in your email or phone number.");
        return;
    }
    axios
      .post(serverUrl + "/api/guests/create", requiredData)
      .then((res) => {
          // if get successful response from api call
          localStorage.setItem('attachGuestName', `${res.data.details.first_name} ${res.data.details.last_name}`);
          localStorage.setItem('guestId', res.data.details.guest_id);
          handleNavigation('/CreateBooking');
      })
      .catch((err) => {
          console.log(err);
      });

};

export function GuestList() {
    const updateSelection = (selectionInput) => {
        localStorage.setItem('attachGuestName',selectionInput.row.name.toString());
        localStorage.setItem('guestId', selectionInput.row.id.toString());
        console.log(selectionInput.id);
        console.log(selectionInput.row.name);
    };
    const navigate = useNavigate();
    const [dataRows, setDataRows] = useState([]); // Step 2
    const dataColumns: GridColDef[] = [
        {
            field: "id",
            headerName: "Guest ID",
            width: 150,
            renderCell: (params) => (
                <Button
                    variant="text"
                    onClick={() => {
                        navigate("/guest/view-guest");
                        broadcastID(params.id);
                    }}
                >
                    {params.value}
                </Button>
            ),
        },
        { field: "first_name", headerName: "First Name", width: 150 },
        { field: "last_name", headerName: "Surname", width: 150 },
        { field: "telephone", headerName: "Telephone", width: 150 },
        { field: "email", headerName: "Email", width: 300 },
        { field: "notes", headerName: "Notes", width: 300 },
    ];
    const broadcastID = (id) => {
        localStorage.setItem("guestIdRow", id.toString());
        console.log(id);
    };

    const getAllGuests = () => {
        console.log("Fetching bookings...");
        axios
            .get(serverUrl + "/api/guests")
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {
                    console.log(res.data);
                    const transformedData = res.data.map((booking) => ({
                        id: booking.guest_id,
                        name: booking.first_name + " " + booking.last_name,
                        telephone: booking.phone_number,
                        email: booking.email_address,
                        notes: booking.notes,
                        first_name : booking.first_name,
                        last_name : booking.last_name,
                    }));
                    setDataRows(transformedData);
                } else {
                    console.error("Unexpected response structure:", res.data);
                    setDataRows([]);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };

    useEffect(() => {
        getAllGuests();
    }, []);

    return (
        <div style={{height: "75%", width: "100%"}}>
            <DataGrid
                rows={dataRows}
                columns={dataColumns}
                initialState={{
                    pagination: {
                        paginationModel: {page: 0, pageSize: 9},
                    },
                }}
                disableColumnSelector
                disableDensitySelector
                slots={{toolbar: GridToolbar}}
                slotProps={{
                    toolbar: {
                        showQuickFilter: true,
                    },
                }}
                selection={true}
                disableMultipleSelection={true}
                onRowClick={updateSelection}
            />
        </div>
    )
}















