import { useEffect, useState } from "react";
import { useFetchServerTimeQuery } from "../services/serverTimeApi";
import { currentDate, getTimeOpening, openingCountdown } from "../utils/civilTimeFunc";

// const CountdownOpening = () => {
//     const {data: serverTime, isSuccess} = useFetchServerTimeQuery()
//     const [time, setTime] = useState({days: 0, hours: 0, minutes: 0, seconds: 0})
//     const dateOpeningUTC = Date.UTC(2026, 8, 28, 20, 0, 0);
//     let localTime;
    
//     useEffect(() => {
//         localTime = new Date()
//     }, [isSuccess])

//     let offset;
//     useEffect(() => {
//         offset = timeDifference(serverTime)
//     }, [isSuccess])
    
//     function timeDifference(servTime) {
//         const sTime = Date.parse(servTime)
//         const timeOffset = Date.parse(localTime) - sTime
//         return timeOffset
//     }

//     setInterval(() => {
//         if(offset){
//             setTime(openingCountdown(offset, dateOpeningUTC))
//         }
//     }, 1000)
const CountdownOpening = () => {
    const { data: serverTime, isSuccess } = useFetchServerTimeQuery();
    const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const dateOpeningUTC = Date.UTC(2026, 11, 5, 16, 0, 0);
    const [localTime, setLocalTime] = useState(null);
    const [offset, setOffset] = useState(null);

    useEffect(() => {
        if (isSuccess) {
            setLocalTime(new Date());
        }
    }, [isSuccess]);

    useEffect(() => {
        if (isSuccess && serverTime && localTime) {
            const calculatedOffset = timeDifference(serverTime);
            setOffset(calculatedOffset);
        }
    }, [isSuccess, localTime, serverTime]);
    
    function timeDifference(servTime) {
        const sTime = Date.parse(servTime);
        const timeOffset = Date.parse(localTime) - sTime; 
        return timeOffset;
    }

    useEffect(() => {
        if (offset === null) return;
        setTime(openingCountdown(offset, dateOpeningUTC));
        const intervalId = setInterval(() => {
            setTime(openingCountdown(offset, dateOpeningUTC));
        }, 1000);

        return () => clearInterval(intervalId);
    }, [offset, dateOpeningUTC]);

    const pad = (num) => String(num).padStart(2, "0");
    // useEffect(() => {
    //     if (!offset) return;
    //     const intervalId = setInterval(() => {
    //         setTime(openingCountdown(offset, dateOpeningUTC));
    //     }, 1000);

    //     return () => clearInterval(intervalId); 
    // }, [offset]); 


    return (
        <div className="countdown_container">
            <div className="countdown_header">{dateOpeningUTC < localTime ? 'Server is Open :' : 'To Server Opening :'}</div>
            {isSuccess && 
            <div className="countdown_items_wrapper">
                <div className="countdown_item_wrapper">
                    <div className="countdown_content">{time.days}</div>
                    <div className="countdown_title">Days</div>
                </div>
                <div className="countdown_item_wrapper">
                    <div className="countdown_content">{pad(time.hours)}</div>
                    <div className="countdown_title">Hours</div>
                </div>
                <div className="countdown_item_wrapper">
                    <div className="countdown_content">{pad(time.minutes)}</div>
                    <div className="countdown_title">Min</div>
                </div>
                <div className="countdown_item_wrapper">
                    <div className="countdown_content">{pad(time.seconds)}</div>
                    <div className="countdown_title">Sec</div>
                </div>
            </div>
            }
        </div>
    );
}

export default CountdownOpening;
