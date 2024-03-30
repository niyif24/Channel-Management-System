import { Layout } from "../Layout";

import React, { useEffect, useState } from "react";
import Select from "@mui/material/Select";
import {DataGrid, GridColDef, GridRowParams, GridValueGetterParams} from "@mui/x-data-grid";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Typography} from "@mui/material";
import { useNavigate } from "react-router-dom";

import { CreateRoom } from "./CreateRoom";
import { ViewRoom } from "./ViewRoom";
import axios from "axios";
import serverUrl from "../../config/host";
import { format } from "date-fns";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export function Dropdown({ children }) {
  const [value, setValue] = useState("");

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <Select value={value} onChange={handleChange}>
      {children}
    </Select>
  );
}

// {
//     field: 'age',
//     headerName: 'Age',
//     type: 'number',
//     width: 90,
// },
// {
//     field: 'fullName',
//     headerName: 'Full name',
//     description: 'This column has a value getter and is not sortable.',
//     sortable: false,
//     width: 160,
//     valueGetter: (params: GridValueGetterParams) =>
//         `${params.row.firstName || ''} ${params.row.lastName || ''}`,
// },

export function Room() {
  const navigate = useNavigate();

  const handleNavigation = (param) => {
    navigate(`/Room/${param}`);
  };
  const [fetchedData, setFetchedData] = useState([]);
  const [roomTypeInfo, setRoomTypeInfo] = useState([]);
  const [deleteId, setDeleteId] = useState(-1);

  const getRoomType = () => {
    console.log("Fetching room type ...");
    axios
      .get(serverUrl + "/api/rooms/roomtype")
      .then((restype) => {
        if (restype.data && Array.isArray(restype.data)) {
          const transformedDataRooms = restype.data.map((room) => ({
            id: room.room_type_id, // Add an 'id' property based on 'booking_id'\
            room_type: room.room_type_name,
          }));
          setRoomTypeInfo(transformedDataRooms);
        } else {
          console.error("Unexpected response structure:", restype.data);
          setRoomTypeInfo([]);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const getTableData = () => {
    console.log("Fetching rooms ...");
    axios
      .get(serverUrl + "/api/rooms")
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          const transformedData = res.data.map((room) => ({
            id: room.room_id,
            room_status: room.room_status,
            floor: room.floor,
            ppn: room.price_per_night,
            room_type: room.room_type_name,
          }));
          setFetchedData(transformedData);
        } else {
          console.error("Unexpected response structure:", res.data);
          setFetchedData([]);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleEvent = (selectionModel) => {
    console.log(selectionModel);
    handleNavigation("ViewRoom");
  };

  const [open, setOpenPopup] = useState(false);

  const columns: GridColDef[] = [
    { field: "id", headerName: "Room ID", width: 200 },
    { field: "room_type", headerName: "Room Type", width: 200 },
    { field: "floor", headerName: "Floor", width: 200 },
    { field: "room_status", headerName: "Status", width: 200 },
    { field: "ppn", headerName: "Price per night", width: 200 },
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
              navigate("");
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
              setDeleteId(params.id);
            }}
        >
          <DeleteIcon />
        </IconButton>,
      ],
    },
  ];

  useEffect(() => {
    getRoomType();
    getTableData();
  }, []);
  const deleteValue = () => {
    console.log("Deleting booking");
    console.log(deleteId);
    axios
        .delete(serverUrl + "/api/rooms/delete/" + deleteId)
        .then((r) => getTableData())
  .catch((err) => {
      console.log(err);
    });
    setOpenPopup(false);
  };

  const closePopup = () => {
    setOpenPopup(false);
  };
  return (
    <Layout>
      <div className="section-body-container content">
        <Dialog open={open}>
          <DialogTitle>{"Confirm deletion of record"}</DialogTitle>
          <DialogContent>
            Are you sure you want to permanently delete this Room?{" "}
          </DialogContent>
          <DialogActions>
            <Button onClick={deleteValue}> Yes </Button>
            <Button onClick={closePopup}> No </Button>
          </DialogActions>
        </Dialog>
        {/*<div className="title">*/}
        <Typography
          variant="h4"
          fontWeight="bold"
          style={{ margin: "25px 0px 25px 0px" }}
        >
          Rooms
        </Typography>
        {/*</div>*/}
        <DataGrid
          rows={fetchedData}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 5 },
            },
          }}
          pageSizeOptions={[5, 10]}
          //onRowSelectionModelChange={}
        />
        <div>
          <Button onClick={() => handleNavigation("CreateRoom")}>
            {" "}
            Create Room{" "}
          </Button>
        </div>
      </div>
    </Layout>
  );
}
