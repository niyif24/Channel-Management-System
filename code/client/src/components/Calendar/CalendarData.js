import { SchedulerData, ViewType } from 'react-big-scheduler';
import dayjs from 'dayjs';
import axios from "axios";
import serverUrl from "../../config/host";
import {format} from "date-fns";

let schedulerData = new SchedulerData(new dayjs().format(DATE_FORMAT), ViewType.Week);

//set locale dayjs to the schedulerData, if your locale isn't English. By default, Scheduler comes with English(en, United States).
// schedulerData.setSchedulerLocale('pt-br'); // this uses dayjs, but it doesn't require dayjs to be installed as its called dynamically
// schedulerData.setCalendarPopoverLocale('pt_BR'); // this uses antd [List of supported locales](https://ant.design/docs/react/i18n#supported-languages)

const setSchedulerData = (schedulerData) => {
    const [rooms, setRooms] = useState([]);
    const [reservations, setReservations] = useState([]);
    const getAllRooms = () => {
        let transformedData = [];
        console.log("Fetching bookings...");
        axios
            .get(serverUrl + "/api/rooms")
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {
                    console.log(res.data);
                    transformedData = res.data.map(room => ({
                        id: room.room_id,
                        name:  room.room_id,
                        roomType: room.room_type_id,
                        floor: room.floor,
                        pricePerNight: room.price_per_night,
                        roomStatus: room.room_status,
                    }));
                    setRooms(transformedData);
                } else {
                    console.error('Unexpected response structure:', res.data);
                    setRooms([]);
                }
            })
            .catch((err) => {
                console.log(err);
            });
        return transformedData;
    };

    const getAllReservations = (roomId) => {
        let transformedData = [];
        console.log("Fetching bookings...");
        axios
            .get(serverUrl + "/api/reservations/" + roomId)
            .then((res) => {
                if (res.data && Array.isArray(res.data)) {
                    console.log(res.data);
                    transformedData = res.data.map(reservation => ({

                    }));
                } else {
                    console.error('Unexpected response structure:', res.data);
                }
            })
            .catch((err) => {
                console.log(err);
            });
        return transformedData;
    };
}


schedulerData.setResources([
    { id: 'r0', name: 'Resource0', groupOnly: true },
    { id: 'r1', name: 'Resource1' },
    { id: 'r2', name: 'Resource2', parentId: 'r0' },
    { id: 'r3', name: 'Resource3', parentId: 'r4' },
    { id: 'r4', name: 'Resource4', parentId: 'r2' },
]);

// the event array should be sorted in ascending order by event.start property
// otherwise there will be some rendering errors
schedulerData.setEvents([
    {
        id: 1,
        start: '2022-12-18 09:30:00',
        end: '2022-12-19 23:30:00',
        resourceId: 'r1',
        title: 'I am finished',
        bgColor: '#D9D9D9',
    },
    {
        id: 2,
        start: '2022-12-18 12:30:00',
        end: '2022-12-26 23:30:00',
        resourceId: 'r2',
        title: 'I am not resizable',
        resizable: false,
    },
    {
        id: 3,
        start: '2022-12-19 12:30:00',
        end: '2022-12-20 23:30:00',
        resourceId: 'r3',
        title: 'I am not movable',
        movable: false,
    },
    {
        id: 4,
        start: '2022-12-19 14:30:00',
        end: '2022-12-20 23:30:00',
        resourceId: 'r1',
        title: 'I am not start-resizable',
        startResizable: false,
    },
    {
        id: 5,
        start: '2022-12-19 15:30:00',
        end: '2022-12-20 23:30:00',
        resourceId: 'r2',
        title: 'R2 has recurring tasks every week on Tuesday, Friday',
        rrule: 'FREQ=WEEKLY;DTSTART=20221219T013000Z;BYDAY=TU,FR',
        bgColor: '#f759ab',
    },
]);

export default schedulerData;
