import { useEffect, useReducer, useState } from 'react';
import { Scheduler, SchedulerData, ViewType, AddMorePopover, wrapperFun } from 'react-big-schedule';
import dayjs from "dayjs";
import axios from "axios";
import serverUrl from "../../config/host";
import {useNavigate} from "react-router-dom";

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

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return '#3875f6'; // Light blue for pending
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
                const roomTypeRes = await axios.get(serverUrl + "/api/rooms/roomtype");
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

    const eventClicked = (schedulerData, event) => {
        broadcastID(event.bookingId);
        navigate('/ViewBooking');
    };

    const ops1 = (schedulerData, event) => {
        alert(`You just executed ops1 to event: {id: ${event.id}, title: ${event.title}}`);
    };

    const ops2 = (schedulerData, event) => {
        alert(`You just executed ops2 to event: {id: ${event.id}, title: ${event.title}}`);
    };

    const newEvent = (schedulerData, slotId, slotName, start, end, type, item) => {
        // if (confirm(`Do you want to create a new event? {slotId: ${slotId}, slotName: ${slotName}, start: ${start}, end: ${end}, type: ${type}, item: ${item}}`)) {
            let newFreshId = 0;
            schedulerData.events.forEach(item => {
                if (item.id >= newFreshId) newFreshId = item.id + 1;
            });

            let newEvent = {
                id: newFreshId,
                title: 'New event you just created',
                start: start,
                end: end,
                resourceId: slotId,
                bgColor: 'purple',
            };
            schedulerData.addEvent(newEvent);
            dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
        // }
    };

    const updateEventStart = (schedulerData, event, newStart) => {
        // if (confirm(`Do you want to adjust the start of the event? {eventId: ${event.id}, eventTitle: ${event.title}, newStart: ${newStart}}`)) {
            schedulerData.updateEventStart(event, newStart);
        // }
        dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
    };

    const updateEventEnd = (schedulerData, event, newEnd) => {
        // if (confirm(`Do you want to adjust the end of the event? {eventId: ${event.id}, eventTitle: ${event.title}, newEnd: ${newEnd}}`)) {
            schedulerData.updateEventEnd(event, newEnd);
        // }
        dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
    };

    const moveEvent = (schedulerData, event, slotId, slotName, start, end) => {
        // if (
        //   confirm(
        //     `Do you want to move the event? {eventId: ${event.id}, eventTitle: ${event.title}, newSlotId: ${slotId}, newSlotName: ${slotName}, newStart: ${start}, newEnd: ${end}`
        //   )
        // ) {
            schedulerData.moveEvent(event, slotId, slotName, start, end);
            dispatch({ type: 'UPDATE_SCHEDULER', payload: schedulerData });
        // }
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
                viewEventText="Ops 1"
                viewEvent2Click={ops2}
                viewEvent2Text="Ops 2"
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
                    {popover}
                </div>
            )}
        </>
    );
}

export default wrapperFun(CalendarScheduler);
