import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "../DataTable";
import { Layout } from "../Layout";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle, FormControl,
  IconButton, InputAdornment, InputBase, Paper, Table, TextField,
  Typography, useMediaQuery,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {DataGrid, GridColDef, GridRowParams, GridToolbar} from "@mui/x-data-grid";
import axios from "axios";
import serverUrl from "../../config/host";
import { format } from "date-fns";
import Box from "@mui/material/Box";
import SearchIcon from '@mui/icons-material/Search';

/**
 * The `main` function for booking search
 * Basic in-line styles are temporarily used
 * @returns {JSX.Element}
 * @constructor
 */
export function Booking({ navigation }) {
  const [open, setOpenPopup] = useState(false);
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState(-1);
  const [dataRows, setDataRows] = useState([]); // Step 2
  // Define dummy data for the source dropdown
  const [filter, setFilter] = useState(""); // New state for filters input
  const isSmallScreen = useMediaQuery("(max-width:1000px)");
  const isMobileScreen = useMediaQuery("(max-width:750px)");
  const dataColumns: GridColDef[] = [
    {
      field: "bookingId",
      headerName: "Booking ID",
      width: 150,
      renderCell: (params) => (
        <Button
          variant="text"
          onClick={() => {
            navigate("/ViewBooking");
            broadcastID(params.id);
          }}
        >
          {params.value}
        </Button>
      ),
    },
    { field: "dateBookingMade", headerName: "Date Booking Made", width: 200 },
    { field: "name", headerName: "Name", width: 150 },
    { field: "telephone", headerName: "Telephone", width: 150 },
    { field: "email", headerName: "Email", width: 300 },
    { field: "channel", headerName: "Channel", width: 120 },
    {
      field: "actions",
      type: "actions",
      headerName: "Actions",
      width: 200,
      getActions: (params: GridRowParams) => [
        <IconButton
          variant="text"
          color="primary"
          onClick={() => {
            navigate("/EditBooking");
            broadcastID(params.id);
          }}
          style={{ marginRight: "5px" }}
        >
          <EditIcon />
        </IconButton>,
        <IconButton
          variant="text"
          color="primary"
          onClick={() => {
            setOpenPopup(true);
            console.log(params.id);
            setDeleteId(params.id);
          }}
        >
          <DeleteIcon />
        </IconButton>,
      ],
    },
  ];
  const broadcastID = (id) => {
    localStorage.setItem("identification", id.toString());
    console.log(id);
  };
  const getAllBookings = () => {
    console.log("Fetching bookings...");
    axios
      .get(serverUrl + "/api/bookings")
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          const transformedData = res.data.map((booking) => ({
            id: booking.booking_id, // Add an 'id' property based on 'booking_id'\
            bookingId: booking.booking_id,
            name: booking.first_name + " " + booking.last_name,
            telephone: booking.phone_number,
            email: booking.email_address,
            dateBookingMade: format(
              new Date(booking.date_booking_made),
              "dd-MM-yyyy"
            ),
            channel: booking.channel,
          }));
          transformedData.sort((a, b) => b.bookingId - a.bookingId); // Sort the data by booking id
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

  const deleteValue = () => {
    console.log("Deleting booking");
    console.log(deleteId);
    axios
      .delete(serverUrl + "/api/bookings/delete/" + deleteId)
      .then((r) => getAllBookings());
    setOpenPopup(false);
  };
  const closePopup = () => {
    setOpenPopup(false);
  };
  const handleSearchChange = (event) => {
    setFilter(event.target.value);
  };

  const getFilteredData = () => {
    const filterTerms = filter.toLowerCase().split(' ').filter(term => term.length > 0);
    return dataRows.filter(row => {
      const textData = [row.bookingId.toString() + ".",row.name.toLowerCase(),row.telephone.toString(), row.email.toLowerCase(), row.dateBookingMade.toString()].join(' ');
      return filterTerms.every(term => textData.includes(term));
    });
  };
  useEffect(() => {
    getAllBookings();
  }, []);


  return (
    <Layout>
      {/* Create text boxes and dropdowns for each field */}
      <div style={{ margin: "0 20px 20px 20px", height: "100%" }}>
        <Dialog open={open}>
          <DialogTitle>{"Confirm deletion of record"}</DialogTitle>
          <DialogContent>
            Are you sure you want to permanently delete this Booking?{" "}
          </DialogContent>
          <DialogActions>
            <Button onClick={deleteValue}> Yes </Button>
            <Button onClick={closePopup} variant={"contained"}> No </Button>
          </DialogActions>
        </Dialog>
        <Typography
          variant="h4"
          fontWeight="bold"
          style={{ margin: "25px 0px 25px 0px", fontSize: isSmallScreen ? "30px" : "38px"}}
        >
          Booking Search
        </Typography>
        <Button
          startIcon={<AddRoundedIcon />}
          variant="contained"
          onClick={() => navigate("/CreateBooking")}
          sx={{ marginBottom: "20px" }}
          size={isSmallScreen ? "small" : "normal"}
        >
          Create Booking
        </Button>
        {isSmallScreen ? (

          <div style={{minHeight: '300px'}}>
            <Box
              component="form"
              sx={{ p: '2px 4px', display: 'flex', flexDirection: 'space-between', alignItems: 'center', width: 200, marginBotton: '5px' }}
            >
              <InputAdornment position={"left"}>
                {/*<IconButton variant="outlined">*/}
                <SearchIcon />
                {/*</IconButton>*/}
              </InputAdornment>
              <InputBase
                sx={{ ml: 1, flex: 1 }}
                onChange={handleSearchChange}
                placeholder="Search..."
              />
            </Box>
            {getFilteredData().length > 0 ? (
              getFilteredData().map(row => (
                <Box key={row.id} style={{ padding: '8px', marginBottom: '10px',  backgroundColor: '#f0f6ff' }}>
                  <div>
                  <span>
                    <em><Typography color={'primary'} sx={{ marginBottom: '5px', fontSize: isMobileScreen ? "14px" : "18px"}}>{`${row.bookingId}. ${row.name}`}</Typography></em>
                  </span>
                    <div className={'userRight'}>
                      <div className={'userTexts'}>
                      <span>
                        <Typography sx={{
                          fontSize: isMobileScreen ? "14px" : "18px",
                          maxWidth: isMobileScreen ? "250px" :  "1000px", // Adjust based on the available space
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap"
                        }}>
                          {`Email: ` + row.email}
                        </Typography>
                      </span>
                      <span>
                        <Typography
                          sx={{fontSize: isMobileScreen ? "14px" : "18px"}}
                        >
                          {`Telephone: ${row.telephone}`}
                        </Typography>
                      </span>
                      <span>
                        <Typography
                          sx={{fontSize: isMobileScreen ? "14px" : "18px"}}
                        >
                          {`Booking Made: ${row.dateBookingMade}`}
                        </Typography>
                      </span>

                      </div>

                      <span>
                    <IconButton
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => {
                        navigate("/EditBooking");
                        broadcastID(row.bookingId);
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => {
                        setOpenPopup(true);
                        setDeleteId(row.bookingId);
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </span>
                    </div>
                  </div>
                </Box>
              ))
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <Typography fontSize={'14px'}>No Data.</Typography>
              </Box>
            )}
          </div>
        ) : (
          <div>
            <DataTable
              rows={dataRows}
              columns={dataColumns}
              getRowId={(row) => row.id}
            />
          </div>
        )}
          {/*<DataTable*/}
          {/*  rows={dataRows}*/}
          {/*  columns={dataColumns}*/}
          {/*  getRowId={(row) => row.id}*/}
          {/*/>*/}
      </div>
    </Layout>
  );
}
export default Booking;
