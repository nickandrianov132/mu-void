import { useEffect, useState } from "react";
import { useFetchServerTimeQuery } from "../../../services/serverTimeApi";
import EventTimerItem from "./EventTimerItem";
const eventsList = [
    {id: "bloodCastle", name: "Blood Castle", offset: 14400, delay: -1800},
    {id: "devilSquare", name: "Devil Square", offset: 14400, delay: 0},
    {id: "chaosCastle", name: "Chaos Castle", offset: 10800, delay: 0},
    {id: "illusionTemple", name: "Illusion Temple", offset: 10800, delay: 2700},
    {id: "goldenInvasion", name: "Golden Invasion", offset: 14400, delay: 0},
    {id: "redDragons", name: "Red Dragons", offset: 10800, delay: -4800},
    {id: "skeletonKing", name: "Death King", offset: 14400, delay: 0},
    {id: "whiteWizard", name: "White Wizard", offset: 7200, delay: -5400},
    {id: "cursedSanta", name: "Cursed Santa", offset: 10800, delay: -1800},
    {id: "cryWolf", name: "Cry Wolf Event", offset: 86400, delay: -65400},
    {id: "lorenDeep1st", name: "Loren Event", offset: 86400, delay: -63000},
    {id: "bonusEvent", name: "Bonus Event", offset: 86400, delay: -61200},
]
const EventTimersDashboard = () => {
    const {data, isSuccess, isError, isLoading} = useFetchServerTimeQuery()
    const [globalOffset, setGlobalOffset] = useState(null)
    // console.log(`globalOffset: ${globalOffset}`);
    // console.log(data);
    useEffect(() => {
        if (isSuccess && data) {
            const localTime = new Date()
            const serverTime = Date.parse(data)
            setGlobalOffset(Date.parse(localTime) - serverTime)
        }
    }, [data, isSuccess])

    if (isLoading) return <div>Loading...</div>
    if (isError) return <div>Server error</div>
    if (globalOffset === null) return null

    return (
        <div className="eventTimersDashboard_container">
            <div className="event_header_wrapper">
                <h4>⌛ Event Timers</h4>
            </div>
            <>
            {eventsList.map((e) => (
                <EventTimerItem key={e.id} event={e.name} eventOffset={e.offset} eventDelay={e.delay} timeOffset={globalOffset} />
            ))}
            </>
        </div>
    );
}

export default EventTimersDashboard;
