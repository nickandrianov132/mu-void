// import { useEffect, useState } from "react";
// import { currentDate, getTime } from "../../../utils/civilTimeFunc";

// const EventTimerItem = ({event, eventOffset, eventDelay, timeOffset}) => {
//     const [time, setTime] = useState('00:00:00')


//     useEffect(() => {
//         setTime(getTime(eventOffset, eventDelay, currentDate(timeOffset)))
//         const eventInterval = setInterval(() => {
//             setTime(getTime(eventOffset, eventDelay, currentDate(timeOffset)))
//         }, 1000)

//         return () => {
//             clearInterval(eventInterval)
//         }
//     }, [eventOffset, eventDelay, timeOffset])


//     return (
//         <div className="eventTimerItem_container">
//             <span className="event_name">{event}</span>
//             <span className="event_time">{time}</span>
//         </div>
//     );
// }

// export default EventTimerItem;

import { useEffect, useState } from "react";
import { currentDate, getTime } from "../../../utils/civilTimeFunc";

const WARNING_SECONDS = 300;

const isEventStartingSoon = (timeStr) => {
    if (!timeStr || timeStr === "00:00:00") return false;

    const hMatch = timeStr.match(/(\d+)\s*h/);
    const mMatch = timeStr.match(/(\d+)\s*m/);
    const sMatch = timeStr.match(/(\d+)\s*s/);

    if (hMatch || mMatch || sMatch) {
        const hours = hMatch ? Number(hMatch[1]) : 0;
        const minutes = mMatch ? Number(mMatch[1]) : 0;
        const seconds = sMatch ? Number(sMatch[1]) : 0;
        const totalSeconds = hours * 3600 + minutes * 60 + seconds;
        return totalSeconds > 0 && totalSeconds <= WARNING_SECONDS;
    }

    return false;
};

const EventTimerItem = ({ event, eventOffset, eventDelay, timeOffset }) => {
    const [time, setTime] = useState("00:00:00");

    useEffect(() => {
        setTime(getTime(eventOffset, eventDelay, currentDate(timeOffset)));
        const eventInterval = setInterval(() => {
            setTime(getTime(eventOffset, eventDelay, currentDate(timeOffset)));
        }, 1000);

        return () => {
            clearInterval(eventInterval);
        };
    }, [eventOffset, eventDelay, timeOffset]);

    const isSoon = isEventStartingSoon(time);

    return (
        <div className={`eventTimerItem_container ${isSoon ? "event_soon" : ""}`}>
            <span className="event_name">{event}</span>
            <span className="event_time">{time}</span>
        </div>
    );
};

export default EventTimerItem;
