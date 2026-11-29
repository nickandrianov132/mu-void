import { useEffect, useState } from "react";
import { finalHours} from "../utils/civilTimeFunc";
import { useFetchServerTimeQuery } from "../services/serverTimeApi";

const ServerTime = () => {
    const {data, isSuccess} = useFetchServerTimeQuery()
    const [time, setTime] = useState('')
    const [offset, setOffset] = useState(0);
    useEffect(() => {
        if (isSuccess && data) {
            const serverTimeMs = Date.parse(data);
            const localTimeMs = Date.now();
            setOffset(localTimeMs - serverTimeMs);
        }
    }, [isSuccess, data]);

    useEffect(() => {
        const tick = () => {
            setTime(finalHours(offset)); 
        };

        const intervalId = setInterval(tick, 1000);
        tick();

        return () => clearInterval(intervalId);
    }, [offset]); 

    const renderTime = () => {
        return time.split('').map((char, index) => {
            if (char === ':') {
            return <div key={index} className="item_divide">:</div>;
            }

            if (/[a-zA-Z]/.test(char)) {
            const amPmClass = char === 'A' || char === 'P' ? 'item_ampm1' : 'item_ampm2';
            return <div key={index} className={amPmClass}>{char}</div>;
            }

            const digitClass = index % 2 === 0 ? 'item_even' : 'item_odd';
            return <div key={index} className={digitClass}>{char}</div>;
        });
    };
    return (
        <div className='serverTime_container'>
            <span>Server Time</span>
            <div className="time_grid_container">
                    {renderTime()}
            </div>
        </div>
    );
    
}

export default ServerTime;
