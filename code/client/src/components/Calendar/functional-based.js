import { useEffect, useReducer, useState } from 'react';
import { Scheduler, SchedulerData, ViewType, AddMorePopover, DemoData, wrapperFun } from 'react-big-schedule';
import dayjs from "dayjs";
import axios from "axios";
import serverUrl from "../../config/host";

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
    // const [roomIds, setRoomIds] = useState([]);
    const [reservations, setReservations] = useState([]);

    const getAllRooms = () => {
        console.log("Fetching Rooms...");
        axios
            .get(serverUrl + "/api/rooms")
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {

                    const transformedData = res.data.map(room => ({
                        id: room.room_id,
                        name: 'Room ' + room.room_id + ' Type ' + room.room_type_id,
                        // roomType: room.room_type_id,
                        // floor: room.floor,
                        // pricePerNight: room.price_per_night,
                        // roomStatus: room.room_status,
                    }));
                    setRooms(transformedData);
                    // setRoomIds(transformedData.map(room => room.id));
                } else {
                    console.error('Unexpected response structure:', res.data);
                    setRooms([]);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return '#74b5fa'; // Light blue for pending
            case 'paid':
                return '#4CAF50'; // Green for paid
            case 'checked-in':
                return '#ecda3b'; // Yellow for checked-in
            case 'checked-out':
                return '#EF3434'; // Red for checked-out
            default:
                return '#757575'; // Default color for unknown status
        }
    };

    const getAllReservations = async () => {
        console.log("Fetching bookings...");
        axios
            .get(serverUrl + "/api/reservations/")
            .then(async (res) => {
                if (res.data && Array.isArray(res.data)) {
                    console.log('HII ' + JSON.stringify(res.data));
                    const transformedData = res.data.map(reservation => ({
                        id: reservation.reservation_id,
                        title: "Reservation " + reservation.reservation_id + " (" + reservation.reservation_status.toUpperCase() + ")",
                        start: reservation.checkin_date,
                        end: reservation.checkout_date,
                        resourceId: reservation.room_id,
                        bgColor: getStatusColor(reservation.reservation_status),
                    }));
                    await setReservations(transformedData);
                } else {
                    console.error('Unexpected response structure:', res.data);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };

    useEffect(() => {
        const fetchAndSetEvents = async () => {
            rooms.length === 0 && await getAllRooms();
            reservations.length === 0 && await getAllReservations();
            rooms.length > 0 && schedulerData.setResources(rooms);
            reservations.length > 0 && schedulerData.setEvents(reservations);
            dispatch({ type: 'INITIALIZE', payload: schedulerData });
        };

        schedulerData = new SchedulerData(dayjs(new Date()), ViewType.Month, false, false, {
            besidesWidth: window.innerWidth <= 1600 ? 100 : 350,
            dayMaxEvents: 2,
            weekMaxEvents: 4,
            monthMaxEvents: 4,
            quarterMaxEvents: 4,
            yearMaxEvents: 4,
        });
        schedulerData.localeDayjs.locale('en');
        fetchAndSetEvents();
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

    const eventClicked = (schedulerData, event) => {
        alert(`You just clicked an event: {id: ${event.id}, title: ${event.title}}`);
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
                    />
                    {popover}
                </div>
            )}
        </>
    );
}

export default wrapperFun(CalendarScheduler);
