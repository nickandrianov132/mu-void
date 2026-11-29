import { useEffect, useState } from "react";
import { GiCastle, GiCrown } from "react-icons/gi";
import { useFetchCastleInfoQuery } from "../../../services/castleApi";
import { useFetchServerTimeQuery } from "../../../services/serverTimeApi";

const HOUR_MS = 3600 * 1000;
const DAY_MS = 24 * HOUR_MS;
const CYCLE_DURATION_MS = 3 * DAY_MS;                    // 72 часа (Пн-Ср или Пт-Вс)
const BATTLE_START_OFFSET_MS = (2 * 24 + 18) * HOUR_MS;  // День 2, 18:00 (+66ч)
const BATTLE_END_OFFSET_MS = (2 * 24 + 20) * HOUR_MS;    // День 2, 20:00 (+68ч)
const WARNING_MS = 30 * 60 * 1000;                       // Подсветка за 30 минут до начала осады

const formatCountdown = (diffMs) => {
    if (diffMs <= 0) return "00h 00m 00s";

    const days = Math.floor(diffMs / DAY_MS);
    const hours = Math.floor((diffMs % DAY_MS) / HOUR_MS);
    const minutes = Math.floor((diffMs % HOUR_MS) / (60 * 1000));
    const seconds = Math.floor((diffMs % (60 * 1000)) / 1000);

    const pad = (n) => String(n).padStart(2, "0");
    return days > 0
        ? `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`
        : `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
};

const getSiegeStage = (elapsedMs) => {
    if (elapsedMs < 23 * HOUR_MS) return "Registration";
    if (elapsedMs < 24 * HOUR_MS) return "Sign Prep";
    if (elapsedMs < 47 * HOUR_MS) return "Sign of Lord";
    if (elapsedMs < 65 * HOUR_MS) return "Guilds Selection";
    if (elapsedMs < BATTLE_START_OFFSET_MS) return "Preparation";
    if (elapsedMs < BATTLE_END_OFFSET_MS) return "Battle Ongoing!";
    return "Cycle Ending";
};

const CastleInfo = () => {
    const { data: castleInfo, isSuccess } = useFetchCastleInfoQuery();
    const { data: serverTime, isSuccess: isTimeSuccess } = useFetchServerTimeQuery();
    const [offset, setOffset] = useState(0);
    const [siegeState, setSiegeState] = useState({
        stage: "Loading...",
        label: "Battle Starts:",
        timer: "00h 00m 00s",
        isSoon: false,
        isLive: false,
    });

    useEffect(() => {
        if (isTimeSuccess && serverTime) {
            setOffset(Date.now() - Date.parse(serverTime));
        }
    }, [isTimeSuccess, serverTime]);

    useEffect(() => {
        if (!isSuccess || !castleInfo?.startDate) return;

        const cycleStartMs = Date.parse(castleInfo.startDate);
        const cycleEndMs = castleInfo.endDate
            ? Date.parse(castleInfo.endDate)
            : cycleStartMs + CYCLE_DURATION_MS;
        const battleStartMs = cycleStartMs + BATTLE_START_OFFSET_MS;
        const battleEndMs = cycleStartMs + BATTLE_END_OFFSET_MS;
        const nextFridayStartMs = cycleEndMs + DAY_MS;

        const updateTimer = () => {
            const currentServerMs = Date.now() - offset;

            // 1. Активный 3-дневный цикл (Пн-Ср или Пт-Вс)
            if (currentServerMs >= cycleStartMs && currentServerMs < cycleEndMs) {
                const elapsedMs = currentServerMs - cycleStartMs;
                const stage = getSiegeStage(elapsedMs);

                if (currentServerMs < battleStartMs) {
                    const timeLeftMs = battleStartMs - currentServerMs;
                    setSiegeState({
                        stage,
                        label: "Battle Starts:",
                        timer: formatCountdown(timeLeftMs),
                        isSoon: timeLeftMs <= WARNING_MS,
                        isLive: false,
                    });
                } else if (currentServerMs < battleEndMs) {
                    setSiegeState({
                        stage: "Battle Ongoing!",
                        label: "Battle Ends:",
                        timer: formatCountdown(battleEndMs - currentServerMs),
                        isSoon: false,
                        isLive: true,
                    });
                } else {
                    setSiegeState({
                        stage: "Finished",
                        label: "Cycle Ends:",
                        timer: formatCountdown(cycleEndMs - currentServerMs),
                        isSoon: false,
                        isLive: false,
                    });
                }
                return;
            }

            // 2. Перерыв в четверг
            if (currentServerMs >= cycleEndMs && currentServerMs < nextFridayStartMs) {
                setSiegeState({
                    stage: "Break (Thu)",
                    label: "Next Cycle:",
                    timer: formatCountdown(nextFridayStartMs - currentServerMs),
                    isSoon: false,
                    isLive: false,
                });
                return;
            }

            // 3. Запасной расчёт после перерыва
            const fallbackNextBattleMs = nextFridayStartMs + BATTLE_START_OFFSET_MS;
            const fallbackTimeLeft = Math.max(0, fallbackNextBattleMs - currentServerMs);
            setSiegeState({
                stage: "Registration",
                label: "Battle Starts:",
                timer: formatCountdown(fallbackTimeLeft),
                isSoon: fallbackTimeLeft > 0 && fallbackTimeLeft <= WARNING_MS,
                isLive: false,
            });
        };

        updateTimer();
        const intervalId = setInterval(updateTimer, 1000);
        return () => clearInterval(intervalId);
    }, [isSuccess, castleInfo, offset]);

    const containerClasses = [
        "castle_info_container",
        siegeState.isSoon ? "siege_soon" : "",
        siegeState.isLive ? "siege_live" : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <>
            {isSuccess && castleInfo && (
                <div className={containerClasses}>
                    <div className="castle_header_wrapper">
                        <GiCastle className="castle_emblem" />
                        <h4>Castle Siege</h4>
                    </div>

                    <div className="cs_info_wrapper">
                        <div className="cs_title">Stage:</div>
                        <div
                            className={`cs_stage_badge ${
                                siegeState.isLive ? "live" : siegeState.isSoon ? "soon" : ""
                            }`}
                        >
                            {siegeState.stage}
                        </div>
                    </div>

                    <div className="cs_info_wrapper">
                        <div className="cs_title">{siegeState.label}</div>
                        <div
                            className={`cs_timer_badge ${
                                siegeState.isLive ? "live" : siegeState.isSoon ? "soon" : ""
                            }`}
                        >
                            {siegeState.timer}
                        </div>
                    </div>

                    <div className="cs_info_wrapper owner_row">
                        <div className="cs_title_owner">
                            <span>CS Owner:</span>
                        </div>
                        {castleInfo.occupy ? (
                            <div className="cs_info_owner">
                                <span>{castleInfo.ownerGuild}</span>
                                <GiCrown className="owner_guild_emblem" />
                            </div>
                        ) : (
                            <div className="cs_info_owner unoccupied">N/A</div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default CastleInfo;





// import { useFetchCastleInfoQuery } from "../../../services/castleApi";
// import Images from "../../../assets/Images";

// const CastleInfo = () => {
//     const {data: castleInfo, isSuccess, isError, isLoading, error } = useFetchCastleInfoQuery()
//     console.log(castleInfo);
//     return (
//         <>
//         {isSuccess &&
//             <div className="castle_info_container">
//                 <div className="castle_header_wrapper">
//                     <img className="shield_logo" src={Images.swords_shield3} />
//                     <h4>Castle Siege:</h4>
//                 </div>
//                 <div className="cs_info_wrapper">
//                     <div className="cs_title">CS Start: </div>
//                     <div className="cs_info">{new Date(castleInfo.startDate).toUTCString().slice(5, 17)}</div>
//                 </div>
//                 <div className="cs_info_wrapper">
//                     <div className="cs_title">CS End: </div>
//                     <div className="cs_info">{new Date(castleInfo.endDate).toUTCString().slice(5, 17)}</div>
//                 </div>
//                 <div className="cs_info_wrapper">
//                     <div className="cs_title_owner">
//                         <span>CS Owner:</span>
//                     </div>
//                     {castleInfo.occupy ?
//                         <div className="cs_info_owner">
//                             <span>{castleInfo.ownerGuild}</span>
//                             <img src={Images.crown3}/>
//                         </div>
//                         :
//                         <div className="cs_info_owner">N/A</div>
//                     }
//                 </div>
//             </div>
//         }
//         </>
//     );
// }

// export default CastleInfo;


// import { GiCastle, GiCrown } from "react-icons/gi";
// import { useFetchCastleInfoQuery } from "../../../services/castleApi";

// const CastleInfo = () => {
//     const { data: castleInfo, isSuccess } = useFetchCastleInfoQuery();
//     console.log(castleInfo);
//     return (
//         <>
//             {isSuccess && castleInfo && (
//                 <div className="castle_info_container">
//                     <div className="castle_header_wrapper">
//                         <GiCastle className="castle_emblem" />
//                         <h4>Castle Siege</h4>
//                     </div>

//                     <div className="cs_info_wrapper">
//                         <div className="cs_title">CS Start:</div>
//                         <div className="cs_info">
//                             {new Date(castleInfo.startDate).toUTCString().slice(5, 17)}
//                         </div>
//                     </div>

//                     <div className="cs_info_wrapper">
//                         <div className="cs_title">CS End:</div>
//                         <div className="cs_info">
//                             {new Date(castleInfo.endDate).toUTCString().slice(5, 17)}
//                         </div>
//                     </div>

//                     <div className="cs_info_wrapper owner_row">
//                         <div className="cs_title_owner">
//                             <span>CS Owner:</span>
//                         </div>
//                         {castleInfo.occupy ? (
//                             <div className="cs_info_owner">
//                                 <span>{castleInfo.ownerGuild}</span>
//                                 <GiCrown className="owner_guild_emblem" />
//                             </div>
//                         ) : (
//                             <div className="cs_info_owner unoccupied">N/A</div>
//                         )}
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// };

// export default CastleInfo;
