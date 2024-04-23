import { useEffect, useReducer, useState } from 'react';
import { Scheduler, SchedulerData, ViewType, AddMorePopover, wrapperFun } from 'react-big-schedule';
import dayjs from "dayjs";
import axios from "axios";
import serverUrl from "../../config/host";
import {useNavigate} from "react-router-dom";
import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material";
import toast from "react-hot-toast";
import {Col, Row} from "antd";

let schedulerData;

const initialState = {
    showScheduler: false,
    viewModel: {},
};

function reducer(state, action) {
    switch (action.type) {
        case 'INITIALIZE':
            return { showScheduler: true, viewModel: action.payload };
        case 'UPDATE_SCHEDULER':
            return { ...state, viewModel: action.payload };
        default:
            return state;
    }
}

function CalendarScheduler() {
    const [state, dispatch] = useReducer(reducer, initialState);

    const [popoverState, setPopoverState] = useState({
        headerItem: undefined,
        left: 0,
        top: 0,
        height: 0,
    });

    const [rooms, setRooms] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [schedulerData, setSchedulerData] = useState(null);
    const [dialogState, dispatchDialog] = useReducer(dialogReducer, {
        showConfirmDialog: false,
        dialogData: null,
    });
    const [dialogType, setDialogType] = useState('');
    const [history, setHistory] = useState([]);

    function dialogReducer(state, action) {
        switch (action.type) {
            case 'OPEN_DIALOG':
                return { ...state, showConfirmDialog: true, dialogData: action.payload };
            case 'CLOSE_DIALOG':
                return { ...state, showConfirmDialog: false, dialogData: null };
            default:
                return state;
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return '#6ea4f6'; // Light blue for pending
            case 'paid':
                return '#efda36'; // Yellow for paid
            case 'checked-in':
                return '#EF3434'; // Red for checked-in
            case 'checked-out':
                return '#4CAF50'; // Green for checked-out
            default:
                return '#757575'; // Default color for unknown status
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const roomRes = await axios.get(serverUrl + "/api/rooms");
                const roomTypeRes = await axios.get(serverUrl + "/api/rooms/roomType/search");
                const reservationRes = await axios.get(serverUrl + "/api/reservations/");

                const fetchedRooms = roomRes.data && Array.isArray(roomRes.data) ? roomRes.data.map(room => ({
                    id: room.room_id,
                    name: `Room ${room.room_id}`,
                    parentId: `t${room.room_type_id}`,
                })) : [];

                const fetchedRoomTypes = roomTypeRes.data && Array.isArray(roomTypeRes.data) ? roomTypeRes.data.filter(roomType =>
                    fetchedRooms.some(room => room.parentId === `t${roomType.room_type_id}`) // Check if there's at least one room of this type
                ).map(roomType => ({
                    id: `t${roomType.room_type_id}`,
                    name: roomType.room_type_name,
                    groupOnly: true,
                })) : [];

                const fetchedResources = [...fetchedRoomTypes, ...fetchedRooms];

                const fetchedReservations = reservationRes.data && Array.isArray(reservationRes.data) ? reservationRes.data.map(reservation => ({
                    id: reservation.reservation_id,
                    reservationId: reservation.reservation_id,
                    title: `${reservation.first_name} ${reservation.last_name} (${reservation.reservation_status.toUpperCase()})`,
                    start: reservation.checkin_date,
                    end: reservation.checkout_date,
                    resourceId: reservation.room_id,
                    bookingId: reservation.booking_id,
                    bgColor: getStatusColor(reservation.reservation_status),
                })) : [];

                setRooms(fetchedResources);
                setReservations(fetchedReservations);

                if (fetchedResources.length && fetchedReservations.length) {
                    const newSchedulerData = new SchedulerData(dayjs(new Date()), ViewType.Month, false, false, {
                        besidesWidth: window.innerWidth <= 1600 ? 100 : 350,
                        dayMaxEvents: 2,
                        weekMaxEvents: 4,
                        monthMaxEvents: 4,
                        quarterMaxEvents: 4,
                        yearMaxEvents: 4,
                        monthCellWidth: 150,
                        nonWorkingTimeHeadColor: `black`,
                        nonWorkingTimeHeadBgColor: `#f7f8fe`,
                        nonWorkingTimeBodyBgColor: `#f7f8fe`,
                        views: [],
                    });

                    newSchedulerData.setResources(fetchedResources);
                    newSchedulerData.setEvents(fetchedReservations);
                    setSchedulerData(newSchedulerData);
                    dispatch({ type: 'INITIALIZE', payload: newSchedulerData });
                }
            } catch (error) {
                console.error("Failed to fetch data:", error);
            }
        };

        fetchData();
    }, []);

    const triggerResizeEvent = () => {
        window.dispatchEvent(new Event('resize'));
    };

    useEffect(() => {
        triggerResizeEvent();
    }, [rooms, reservations]);

    const prevClick = schedulerData => {
        schedulerData.prev();
        schedulerData.setEvents(reservations);
        dispatch({type: 'UPDATE_SCHEDULER', payload: schedulerData});
    };

    const nextClick = schedulerData => {
        schedulerData.next();
        schedulerData.setEvents(reservations);
        dispatch({type: 'UPDATE_SCHEDULER', payload: schedulerData});
    };

    const onViewChange = (schedulerData, view) => {
        schedulerData.setViewType(view.viewType, view.showAgenda, view.isEventPerspective);
        schedulerData.setEvents(reservations);
        dispatch({type: 'UPDATE_SCHEDULER', payload: schedulerData});
    };

    const onSelectDate = (  schedulerData, date) => {
        schedulerData.setDate(date);
        schedulerData.setEvents(reservations);
        dispatch({type: 'UPDATE_SCHEDULER', payload: schedulerData});
    };

    const broadcastID = (id) => {
        localStorage.setItem('identification',id.toString())
        console.log(id);
    };

    const navigate = useNavigate();

    const eventItemPopoverTemplateResolver = (schedulerData, eventItem, title, start, end) => {
        return (
              <div style={{width: '300px'}}>
                  <Row type="flex" align="middle">
                      <Col span={2}>
                          <div className="status-dot" style={{backgroundColor: eventItem.bgColor}} />
                      </Col>
                      <Col span={22} className="overflow-text">
                          <span className="header2-text" title={title}>{title}</span>
                      </Col>
                  </Row>
                  <Row type="flex" align="middle">
                      <Col span={2}>
                          <div />
                      </Col>
                      <Col span={22}>
                          <span className="header1-text">{start.format("MMM. DD")} - {end.format("MMM. DD")}</span>
                      </Col>
                  </Row>
              </div>
        );
    };

    const eventClicked = (schedulerData, event) => {
        broadcastID(event.bookingId);
        navigate('/ViewBooking');
    };

    const ops1 = (schedulerData, event) => {
        broadcastID(event.bookingId);
        navigate('/ViewBooking');
    };

    const ops2 = (schedulerData, event) => {
        setDialogType('deleteEvent')
        handleOpenDialog(event);
    };

    const handleOpenDialog = (eventData) => {
        dispatchDialog({ type: 'OPEN_DIALOG', payload: eventData });
    };

    const handleCancel = () => {
        undoChange();
        dispatchDialog({ type: 'CLOSE_DIALOG' });
    };

    const handleConfirmNewEvent = () => {
        // axios
        //   .get(serverUrl + "/api/rooms/" + roomId)
        //   .then((res) => {
        //       // if get successful response from api call
        //       localStorage.setItem("roomDataFromCalendar", JSON.stringify(res.data));
        //       navigate('/CreateBooking?calendarEvent=true')
        //   })
        //   .catch((err) => {
        //       console.log(err);
        //       localStorage.setItem("roomDataFromCalendar", undefined);
        //       localStorage.setItem("roomStartFromCalendar", undefined);
        //       localStorage.setItem("roomEndFromCalendar", undefined);
        //   });
        navigate('/CreateBooking')
    };


    const handleConfirmUpdateStart = () => {
        const reservation_id = dialogState.dialogData.event.reservationId;
        const room_id = dialogState.dialogData.event.resourceId;
        const checkin_date = dayjs(dialogState.dialogData.newStart).format('YYYY-MM-DD');
        const checkout_date = dayjs(dialogState.dialogData.event.end).format('YYYY-MM-DD');

        const requestBody = {
            reservation_id: reservation_id,
            room_id: room_id,
            checkin_date: checkin_date,
            checkout_date: checkout_date,
        };
        console.log("Updating Reservation: " + JSON.stringify(requestBody));
        axios
            .put(serverUrl + "/api/reservations/edit", requestBody)
            .then((res) => {
                // if get successful response from api call
                console.log(res.data);
                toast.success(`Room ${room_id} booked from ${checkin_date} to ${checkout_date}.`);
            })
            .catch((err) => {
                console.log(err);
            });
    };

    const handleConfirmUpdateEnd = () => {
        const reservation_id = dialogState.dialogData.event.reservationId;
        const room_id = dialogState.dialogData.event.resourceId;
        const checkin_date = dayjs(dialogState.dialogData.event.start).format('YYYY-MM-DD');
        const checkout_date = dayjs(dialogState.dialogData.newEnd).format('YYYY-MM-DD');

        const requestBody = {
            reservation_id: reservation_id,
            room_id: room_id,
            checkin_date: checkin_date,
            checkout_date: checkout_date,
        };
        console.log("Updating Reservation: " + JSON.stringify(requestBody));
        axios
          .put(serverUrl + "/api/reservations/edit", requestBody)
          .then((res) => {
              // if get successful response from api call
              console.log(res.data);
              toast.success(`Room ${room_id} booked from ${checkin_date} to ${checkout_date}.`);
          })
          .catch((err) => {
              console.log(err);
          });
    };

    const handleConfirmMoveEvent = () => {
        const reservation_id = dialogState.dialogData.event.reservationId;
        const room_id = dialogState.dialogData.event.resourceId;
        const checkin_date = dayjs(dialogState.dialogData.event.start).format('YYYY-MM-DD');
        const checkout_date = dayjs(dialogState.dialogData.event.end).format('YYYY-MM-DD');

        const requestBody = {
            reservation_id: reservation_id,
            room_id: room_id,
            checkin_date: checkin_date,
            checkout_date: checkout_date,
        };
        console.log("Updating Reservation: " + JSON.stringify(requestBody));
        axios
          .put(serverUrl + "/api/reservations/edit", requestBody)
          .then((res) => {
              // if get successful response from api call
              console.log(res.data);
              toast.success(`Room ${room_id} booked from ${checkin_date} to ${checkout_date}.`);
          })
          .catch((err) => {
              console.log(err);
          });
    };

    const handleConfirmDeleteEvent = () => {
        // TODO: API Call to delete event
        console.log('Delete event');
    };

    const handleConfirm = () => {
        switch (dialogType) {
            case 'newEvent':
                handleConfirmNewEvent();
                break;
            case 'updateStart':
                handleConfirmUpdateStart();
                break;
            case 'updateEnd':
                handleConfirmUpdateEnd();
                break;
            case 'moveEvent':
                handleConfirmMoveEvent();
                break;
            case 'deleteEvent':
                handleConfirmDeleteEvent();
                break;
            default:
                break;
        }
        dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
        dispatchDialog({ type: 'CLOSE_DIALOG' });
    };

    const ConfirmDialog = () => (
        <Dialog
            open={dialogState.showConfirmDialog}
            onClose={handleCancel}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
        >
            <DialogTitle id="alert-dialog-title">{"Confirm Action"}</DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    {dialogType === 'newEvent' && `Do you want to create a new event?`}
                    {dialogType === 'updateStart' && `Do you want to adjust the start of the event?`}
                    {dialogType === 'updateEnd' && `Do you want to adjust the end of the event?`}
                    {dialogType === 'moveEvent' && `Do you want to move the event?`}
                    {dialogType === 'deleteEvent' && `Do you want to delete the event?`}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCancel}>Cancel</Button>
                <Button onClick={handleConfirm} variant={"contained"}>
                    Confirm
                </Button>
            </DialogActions>
        </Dialog>
    );

    const undoChange = () => {
        const lastEvent = history.pop();
        setHistory(history);

        if (lastEvent) {
            const event = schedulerData.events.find(e => e.id === lastEvent.id);
            if (event) {
                schedulerData.updateEventStart(event, lastEvent.start);
                schedulerData.updateEventEnd(event, lastEvent.end);
                schedulerData.moveEvent(event, lastEvent.resourceId, event.slotName, lastEvent.start, lastEvent.end);
                dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
            }
        }
    };

    const saveToHistory = (event) => {
        setHistory(currentHistory => [...currentHistory, {
            id: event.id,
            start: event.start,
            end: event.end,
            resourceId: event.resourceId
        }]);
    };

    // Example of how you might trigger the dialog
    const newEvent = (schedulerData, slotId, slotName, start, end, type, item) => {
        const eventData = { schedulerData, slotId, slotName, start, end, type, item };
        setDialogType('newEvent')
        // setRoomId(slotId)
        // localStorage.setItem("roomStartFromCalendar", start);
        // let endDate = new Date(end);
        // endDate.setHours(24, 0, 0, 0);
        // localStorage.setItem("roomEndFromCalendar", endDate);
        handleOpenDialog(eventData);
    };

    const updateEventStart = (schedulerData, event, newStart) => {
        saveToHistory(event);
        const eventData = { schedulerData, event, newStart };
        schedulerData.updateEventStart(event, newStart);
        dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
        setDialogType('updateStart')
        handleOpenDialog(eventData);
    };

    const updateEventEnd = (schedulerData, event, newEnd) => {
        saveToHistory(event);
        const eventData = { schedulerData, event, newEnd };
        schedulerData.updateEventEnd(event, newEnd);
        dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
        setDialogType('updateEnd')
        handleOpenDialog(eventData);
    };

    const moveEvent = (schedulerData, event, slotId, slotName, start, end) => {
        saveToHistory(event);
        const eventData = { schedulerData, event, slotId, slotName, start, end };
        dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
        setDialogType('moveEvent')
        schedulerData.moveEvent(event, slotId, slotName, start, end);
        handleOpenDialog(eventData);
    };

    const onSetAddMoreState = newState => {
        if (newState === undefined) {
            setPopoverState({
                headerItem: undefined,
                left: 0,
                top: 0,
                height: 0,
            });
        } else {
            setPopoverState({
                ...newState,
            });
        }
    };

    const toggleExpandFunc = (schedulerData, slotId) => {
        schedulerData.toggleExpandStatus(slotId);
        dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
    };

    let popover = <div />;
    if (popoverState.headerItem !== undefined) {
        popover = (
            <AddMorePopover
                headerItem={popoverState.headerItem}
                eventItemClick={eventClicked}
                viewEventClick={ops1}
                viewEventText="View"
                viewEvent2Click={ops2}
                viewEvent2Text="Delete"
                schedulerData={state.viewModel}
                closeAction={onSetAddMoreState}
                left={popoverState.left}
                top={popoverState.top}
                height={popoverState.height}
                moveEvent={moveEvent}
            />
        );
    }

    return (
        <>
            {state.showScheduler && (
                <div>
                    <Scheduler
                        schedulerData={state.viewModel}
                        prevClick={prevClick}
                        nextClick={nextClick}
                        onSelectDate={onSelectDate}
                        onViewChange={onViewChange}
                        eventItemClick={eventClicked}
                        eventItemPopoverTemplateResolver={eventItemPopoverTemplateResolver}
                        viewEventClick={ops1}
                        viewEventText="View"
                        viewEvent2Text="Delete"
                        viewEvent2Click={ops2}
                        updateEventStart={updateEventStart}
                        updateEventEnd={updateEventEnd}
                        moveEvent={moveEvent}
                        newEvent={newEvent}
                        onSetAddMoreState={onSetAddMoreState}
                        toggleExpandFunc={toggleExpandFunc}
                        views={['month']} // Only the month view is available
                    />
                    <ConfirmDialog />
                    {popover}
                </div>
            )}
        </>
    );
}

export default wrapperFun(CalendarScheduler);
