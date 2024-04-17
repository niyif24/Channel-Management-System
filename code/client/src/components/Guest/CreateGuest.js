import {Layout} from "../Layout";
import {Button, FormControl, Grid, IconButton, InputLabel, OutlinedInput, Typography} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBackIosRounded";
import SaveIcon from "@mui/icons-material/Save";
import React, {useState} from "react";
import axios from "axios";
import serverUrl from "../../config/host";
import {useNavigate} from "react-router-dom";
import toast from "react-hot-toast";

export function CreateGuest() {
  const [currentGuestInfo,setCurrentGuestInfo] = useState({
    first_name: "",
    last_name: "",
    email: "",
    telephone: "",
    notes: "",
  });
  const handleSaveClick = () => {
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
        console.log(res.data);
        navigate(-1);
      })
      .catch((err) => {
        console.log(err);
      });

  };
  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1);
  };

  const handleUpdateName = (e) => {
    setCurrentGuestInfo({...currentGuestInfo, first_name: e.target.value});
  };
  const handleUpdateLastName = (e) => {
    setCurrentGuestInfo({...currentGuestInfo, last_name: e.target.value});
  };
  const handleUpdateTelephone = (e) => {
    setCurrentGuestInfo({...currentGuestInfo, telephone: e.target.value});
  };
  const handleUpdateEmail = (e) => {
    setCurrentGuestInfo({...currentGuestInfo, email: e.target.value});
  };
  const handleUpdateNotes = (e) => {
    setCurrentGuestInfo({...currentGuestInfo, notes: e.target.value});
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
            Create Guest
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
        <Grid container spacing={2} rowSpacing={2}>
          <Grid item xs={12} lg={4}>
            <FormControl fullWidth>
              <FormControl style={{ marginBottom: "20px", marginTop: "20px" }}>
                <InputLabel>First name</InputLabel>
                <OutlinedInput
                  label="FirstName"
                  onChange = {handleUpdateName}
                />
              </FormControl>
              <FormControl style={{ marginBottom: "20px"}}>
                <InputLabel>Surname</InputLabel>
                <OutlinedInput
                  label="LastName"
                  onChange = {handleUpdateLastName}
                />
              </FormControl>
              <FormControl style={{ marginBottom: "20px"}}>
                <InputLabel>Telephone</InputLabel>
                <OutlinedInput
                  label="Telephone"
                  type = "tel"
                  onChange = {handleUpdateTelephone}
                />
              </FormControl>
              <FormControl style={{ marginBottom: "20px"}}>
                <InputLabel>Email</InputLabel>
                <OutlinedInput
                  label="Email"
                  onChange = {handleUpdateEmail}
                />
              </FormControl>
              <FormControl style={{ marginBottom: "20px"}}>
                <InputLabel>Notes</InputLabel>
                <OutlinedInput
                  label="Notes"
                  onChange = {handleUpdateNotes}
                />
              </FormControl>
            </FormControl>
          </Grid>
        </Grid>
      </div>
    </Layout>
  )
}
