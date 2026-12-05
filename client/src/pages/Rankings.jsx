import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { GiAxeSword, GiCrown, GiStarsStack } from 'react-icons/gi';

import { useFetchAllCharQuery } from "../services/charApi";
import { CHARACTER_CARD_ROUTE } from "../utils/constants";
import { addCharacters } from "../store/slices/characterSlice";
import { checkCharClass, filterChars, grToMlConvert } from "../utils/functions";

import OnlineIndicator from "./pagesComponents/RankingsComp/OnlineIndicator";
import RankingsSortPanel from "./pagesComponents/RankingsComp/RankingsSortPanel";
import Spinner from "../components/Spinner";
import VipBadge from "./pagesComponents/RankingsComp/VipBadge";


// Вспомогательная функция для бейджа места в таблице
const renderRankBadge = (rank) => {
    if (rank === 1) return <div className="rank_star gold"><GiCrown /> {rank}</div>;
    if (rank === 2) return <div className="rank_star silver"><GiStarsStack /> {rank}</div>;
    if (rank === 3) return <div className="rank_star bronze"><GiStarsStack /> {rank}</div>;
    return <div className="rank_star default"><GiAxeSword /> {rank}</div>;
};

const Rankings = () => {
    // 1. Получаем сырые данные без .filter() внутри selectFromResult, 
    // чтобы ссылка на data не менялась при каждом рендере
    const { data: rawChars, isSuccess, isLoading, isError } = useFetchAllCharQuery();
    // 2. Мемоизируем отфильтрованный массив
    const chars = useMemo(() => {
        return rawChars?.filter((e) => filterChars(e.id)) || [];
    }, [rawChars]);
    console.log(chars);
    
    const characters = useSelector(state => state.characters);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // 3. Теперь chars меняется только когда реально обновились rawChars с сервера
    useEffect(() => {
        if (isSuccess && chars.length > 0) {
            dispatch(addCharacters(chars));
        }
    }, [isSuccess, chars, dispatch]);

    if (isLoading) return <Spinner />;
    if (isError) return <div className="rankings_error">Failed to load rankings. Try again later.</div>;

    // Разделяем Топ-3 для подиума и остальных игроков (или можно оставить всех в таблице)
    const topThree = characters?.slice(0, 3) || [];
    const restPlayers = characters?.slice(3) || [];


    const handleRowClick = (name) => {
        navigate(`${CHARACTER_CARD_ROUTE}/${name}`);
    };

  return (
    <div className="rankings_container">
      <RankingsSortPanel />

      {/* ПОДИУМ ДЛЯ ТОП-3 */}
      {topThree.length > 0 && (
        <div className="podium_wrapper">
          {topThree.map((char, index) => {
            const rank = index + 1;
            return (
              <div
                key={char.name}
                className={`podium_card rank_${rank}`}
                onClick={() => handleRowClick(char.name)}
              >
                <div className="podium_crown">
                  {rank === 1 ? <GiCrown /> : `#${rank}`}
                </div>
                <div className="podium_header">
                  <OnlineIndicator online={char.online} />
                  <span className="podium_name">{char.name}</span>
                  {/* VIP-значок на подиуме */}
                  <VipBadge
                    vipType={char.vipType}
                    vipDateExpire={char.vipDateExpire}
                  />
                </div>
                <div className="podium_class">{checkCharClass(char.class)}</div>
                <div className="podium_guild">
                  {char.charGuild ? `[${char.charGuild}]` : "No Guild"}
                </div>
                <div className="podium_stats">
                  <div className="stat_box">
                    <span className="stat_label">LVL / ML</span>
                    <span className="stat_val">
                      {char.cLevel}
                      <sup>{grToMlConvert(char.gReset)}</sup>
                    </span>
                  </div>
                  <div className="stat_box">
                    <span className="stat_label">RES / GR</span>
                    <span className="stat_val highlight">
                      {char.reset}
                      <sup>{char.gReset}</sup>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ОСНОВНАЯ ТАБЛИЦА (с 4 места и ниже) */}
      <table className="rankings_table">
        <thead>
          <tr>
            <th className="th_num"># Top</th>
            <th className="th_name">Player</th>
            <th className="th_class">Class</th>
            <th className="th_guild">Guild</th>
            <th className="th_lvl">
              Level<sup className="sup_mLevel">ML</sup>
            </th>
            <th className="th_reset">
              Reset<sup className="sup_mLevel">GR</sup>
            </th>
          </tr>
        </thead>
        <tbody className="rankings_tbody">
          {restPlayers.map((char, i) => {
            const actualRank = i + 4;
            return (
              <tr key={char.name} onClick={() => handleRowClick(char.name)}>
                <td>{renderRankBadge(actualRank)}</td>
                <td className="td_name">
                  <div className="player_cell">
                    <OnlineIndicator online={char.online} />
                    <span>{char.name}</span>
                    {/* VIP-значок в таблице */}
                    <VipBadge
                      vipType={char.vipType}
                      vipDateExpire={char.vipDateExpire}
                    />
                  </div>
                </td>
                <td className="td_class">
                  <span className={`class_badge class_${char.class}`}>
                    {checkCharClass(char.class)}
                  </span>
                </td>
                <td className="td_guild">
                  {char.charGuild ? (
                    char.charGuild
                  ) : (
                    <span className="empty_guild">—</span>
                  )}
                </td>
                <td className="td_lvl">
                  {char.cLevel}
                  <sup className="sup_mLevel">{grToMlConvert(char.gReset)}</sup>
                </td>
                <td className="td_reset">
                  <span className="reset_num">{char.reset}</span>
                  <sup className="sup_mLevel">{char.gReset}</sup>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td className="table_footer_td" colSpan={6}>
              Top Players • MU-Void
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};


//     return (
//         <div className="rankings_container">
//             <RankingsSortPanel />

//             {/* ПОДИУМ ДЛЯ ТОП-3 */}
//             {topThree.length > 0 && (
//                 <div className="podium_wrapper">
//                     {topThree.map((char, index) => {
//                         const rank = index + 1;
//                         return (
//                             <div 
//                                 key={char.name} 
//                                 className={`podium_card rank_${rank}`}
//                                 onClick={() => handleRowClick(char.name)}
//                             >
//                                 <div className="podium_crown">
//                                     {rank === 1 ? <GiCrown /> : `#${rank}`}
//                                 </div>
//                                 <div className="podium_header">
//                                     <OnlineIndicator online={char.online} />
//                                     <span className="podium_name">{char.name}</span>
//                                 </div>
//                                 <div className="podium_class">{checkCharClass(char.class)}</div>
//                                 <div className="podium_guild">
//                                     {char.charGuild ? `[${char.charGuild}]` : "No Guild"}
//                                 </div>
//                                 <div className="podium_stats">
//                                     <div className="stat_box">
//                                         <span className="stat_label">LVL / ML</span>
//                                         <span className="stat_val">{char.cLevel}<sup>{grToMlConvert(char.gReset)}</sup></span>
//                                     </div>
//                                     <div className="stat_box">
//                                         <span className="stat_label">RES / GR</span>
//                                         <span className="stat_val highlight">{char.reset}<sup>{char.gReset}</sup></span>
//                                     </div>
//                                 </div>
//                             </div>
//                         );
//                     })}
//                 </div>
//             )}

//             {/* ОСНОВНАЯ ТАБЛИЦА (с 4 места и ниже) */}
//             <table className="rankings_table">
//                 <thead>
//                     <tr>
//                         <th className="th_num"># Top</th>
//                         <th className="th_name">Player</th>
//                         <th className="th_class">Class</th>
//                         <th className="th_guild">Guild</th>
//                         <th className="th_lvl">Level<sup className="sup_mLevel">ML</sup></th>
//                         <th className="th_reset">Reset<sup className="sup_mLevel">GR</sup></th>
//                     </tr>
//                 </thead>
//                 <tbody className="rankings_tbody">
//                     {restPlayers.map((char, i) => {
//                         const actualRank = i + 4; // так как первые 3 на подиуме
//                         return (
//                             <tr key={char.name} onClick={() => handleRowClick(char.name)}>
//                                 <td>{renderRankBadge(actualRank)}</td>
//                                 <td className="td_name">
//                                     <div className="player_cell">
//                                         <OnlineIndicator online={char.online} />
//                                         <span>{char.name}</span>
//                                     </div>
//                                 </td>
//                                 <td className="td_class">
//                                     <span className={`class_badge class_${char.class}`}>
//                                         {checkCharClass(char.class)}
//                                     </span>
//                                 </td>
//                                 <td className="td_guild">
//                                     {char.charGuild ? char.charGuild : <span className="empty_guild">—</span>}
//                                 </td>
//                                 <td className="td_lvl">
//                                     {char.cLevel}<sup className="sup_mLevel">{grToMlConvert(char.gReset)}</sup>
//                                 </td>
//                                 <td className="td_reset">
//                                     <span className="reset_num">{char.reset}</span>
//                                     <sup className="sup_mLevel">{char.gReset}</sup>
//                                 </td>
//                             </tr>
//                         );
//                     })}
//                 </tbody>
//                 <tfoot>
//                     <tr>
//                         <td className="table_footer_td" colSpan={6}>
//                             Top Players • MU-Void
//                         </td>
//                     </tr>
//                 </tfoot>
//             </table>
//         </div>
//     );
// };

export default Rankings;
