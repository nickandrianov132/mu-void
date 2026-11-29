import Images from '../../../assets/Images';
import { useFetchAccountCharResetMutation } from '../../../services/userApi';
import { validateCharReset, checkLocation, checkCharClass, checkResLvl, tipResLvl, checkZenRes, tipZenRes, pretyZen } from '../../../utils/functions'
import SpinnerSmall from '../../../components/SpinnerSmall'


const UserCharCard = ({ cStatus, cGuild, cName, cClass, cLevel, mLevel, cReset, cStr, cAgi, cVit, cEne, cCmd, cGrandReset, mapNumber, cZen}) => {
    const [fetchAccountCharReset, {data, isLoading, isSuccess, isError, error}] = useFetchAccountCharResetMutation()

    function setImg(){
        let img = ''
        if(cClass === 16 || cClass === 17 || cClass === 18 ) {
            img = Images.dk
        }
        else if(cClass === 0 || cClass === 1 || cClass === 2 ) {
            img = Images.wiz
        }
        else if(cClass === 32 || cClass === 33 || cClass === 34 ) {
            img = Images.elf
        } 
        else if(cClass === 80 || cClass === 81 || cClass === 82 ) {
            img = Images.summ
        } 
        else if (cClass === 48 || cClass === 50 ){
            img = Images.mg
        }
        else if (cClass === 64 || cClass === 66 ){
            img = Images.dl
        }
        else if (cClass === 96 || cClass === 98 ){
            img = Images.rf
        }
        return img
    }
    let image = setImg();


     async function handlerReset(e) {
        e.preventDefault()
        const character = {name: cName}
        await fetchAccountCharReset(character)
    }

        return (
        <div className='user_char_card_container'>
            <div className='user_char_wrapper_div'>
                {/* Левая колонка: портрет персонажа */}
                <div className='user_char_card_img_div'>
                    <img className='user_char_img' src={image} alt={cName} />
                </div>

                {/* Правая колонка: шапка + сетка характеристик */}
                <div className='user_char_card_info_div'>
                    <div className='user_char_header'>
                        <div className='char_title_group'>
                            <h4 className='user_char_name'>{cName}</h4>
                            <span className='user_char_class'>{checkCharClass(cClass)}</span>
                        </div>

                        <div className='char_meta_group'>
                            {cGuild && <span className='em_char_guild'>🛡️ {cGuild}</span>}
                            {cStatus == 1 ? (
                                <span className='status_badge online'>● Online</span>
                            ) : (
                                <span className='status_badge offline'>● Offline</span>
                            )}
                        </div>
                    </div>

                    {/* Сетка характеристик 2 колонки */}
                    <div className='user_char_stats_grid'>
                        <div className='stat_cell highlight'>
                            <span className='stat_label'>Grand Reset</span>
                            <span className='stat_val'>{cGrandReset || "0"}</span>
                        </div>
                        <div className='stat_cell highlight'>
                            <span className='stat_label'>Reset</span>
                            <span className='stat_val'>{cReset}</span>
                        </div>

                        <div className='stat_cell'>
                            <span className='stat_label'>Level</span>
                            <span className='stat_val level_val'>{cLevel}</span>
                        </div>
                        <div className='stat_cell'>
                            <span className='stat_label'>Map</span>
                            <span className='stat_val'>{checkLocation(mapNumber)}</span>
                        </div>

                        <div className='stat_cell'>
                            <span className='stat_label'>Strength</span>
                            <span className='stat_val'>{cStr}</span>
                        </div>
                        <div className='stat_cell'>
                            <span className='stat_label'>Agility</span>
                            <span className='stat_val'>{cAgi}</span>
                        </div>

                        <div className='stat_cell'>
                            <span className='stat_label'>Vitality</span>
                            <span className='stat_val'>{cVit}</span>
                        </div>
                        <div className='stat_cell'>
                            <span className='stat_label'>Energy</span>
                            <span className='stat_val'>{cEne}</span>
                        </div>

                        {cCmd !== 0 && (
                            <div className='stat_cell'>
                                <span className='stat_label'>Command</span>
                                <span className='stat_val'>{cCmd}</span>
                            </div>
                        )}

                        <div className={`stat_cell zen_cell ${cCmd === 0 ? 'full_row' : ''}`}>
                            <span className='stat_label'>Zen</span>
                            <span className='stat_val zen_val'>{pretyZen(cZen)}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Нижняя панель: предупреждения и кнопка Make Reset */}
            <div className='user_char_btn_wrapper'>
                <div className='user_char_res_warning'>
                    {isSuccess && <span className='res_tip_span_success'>{data.message}</span>}
                    {isError && <span className='res_tip_span_error'>{error.data.error}</span>}

                    {!validateCharReset(cStatus, cLevel, cReset, cGrandReset, cZen) && (
                        <>
                            {cReset >= 20 ? (
                                <p className='res_warn_p_max_res'>
                                    <em>🔹</em> You have reached maximum Reset <em>🎉🎉</em>
                                </p>
                            ) : (
                                <>
                                    {!checkResLvl(cLevel, cReset, cGrandReset) && (
                                        <span className='res_tip_span_error'>
                                            {tipResLvl(cLevel, cReset, cGrandReset)}
                                        </span>
                                    )}
                                    {!checkZenRes(cZen, cReset, cGrandReset) &&
                                        tipZenRes(cZen, cReset, cGrandReset) && (
                                            <span className='res_tip_span_error'>
                                                ⛔ Required{" "}
                                                <em className='em_zen'>
                                                    {pretyZen(tipZenRes(cZen, cReset, cGrandReset))} Zen
                                                </em>{" "}
                                                more!
                                            </span>
                                        )}
                                    {cStatus === 1 && (
                                        <span className='res_tip_span_error'>
                                            ⚠️ Character should be offline!
                                        </span>
                                    )}
                                </>
                            )}
                        </>
                    )}
                </div>

                <div className='user_char_btn_div'>
                    {isLoading ? (
                        <SpinnerSmall />
                    ) : !validateCharReset(cStatus, cLevel, cReset, cGrandReset, cZen) ? (
                        <button disabled={true} className='user_char_btn_disabled'>
                            Make Reset
                        </button>
                    ) : (
                        <button
                            disabled={false}
                            className='user_char_btn'
                            onClick={(e) => handlerReset(e)}
                        >
                            Make Reset
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
    // return (
    //     <div className='user_char_card_container'>
    //         <div className='user_char_wrapper_div'>
    //         <div className='user_char_card_img_div'>
    //             <img className='user_char_img' src={image} />
    //         </div>     
    //         <div className='user_char_card_table_div'>
    //             <table className='user_char_table'>
    //                 <thead>
    //                     <tr>
    //                         <th className='user_th'>{cName}</th>
    //                         <th className='user_th'></th>
    //                     </tr>
    //                 </thead>
    //                 <tbody className='user_tbody'>
    //                     <tr>
    //                         <td>Class</td>
    //                         <td>{checkCharClass(cClass)}</td>
    //                     </tr>
    //                     <tr>
    //                         <td>Status</td>
    //                         {cStatus == 1 ?
    //                             <td className='user_char_card_table_td_online'>Online</td>
    //                             :
    //                             <td className='user_char_card_table_td_offline'>Offline</td>
    //                         }
    //                     </tr>
    //                     <tr>
    //                         <td>Guild</td>
    //                         <td>{cGuild ? <em className='em_char_guild'>{cGuild}</em> : " — "}</td>
    //                     </tr>
    //                     <tr>
    //                         <td>Grand Reset</td>
    //                         <td>{cGrandReset ? cGrandReset : "0"}</td>
    //                     </tr>
    //                     <tr>
    //                         <td>Reset</td>
    //                         <td>{cReset}</td>
    //                     </tr>
    //                     <tr>
    //                         <td>Level</td>
    //                         <td>{cLevel}</td>
    //                     </tr>
    //                     <tr>
    //                         <td>Strength</td>
    //                         <td>{cStr}</td>
    //                     </tr>
    //                     <tr>
    //                         <td>Agility</td>
    //                         <td>{cAgi}</td>
    //                     </tr>
    //                     <tr>
    //                         <td>Vitality</td>
    //                         <td>{cVit}</td>
    //                     </tr>
    //                     <tr>
    //                         <td>Energy</td>
    //                         <td>{cEne}</td>
    //                     </tr>
    //                     {cCmd !== 0 &&
    //                       <tr>
    //                         <td>Command</td>
    //                         <td>{cCmd}</td>
    //                     </tr>  
    //                     }
    //                     <tr>
    //                         <td>Map</td>
    //                         <td>{checkLocation(mapNumber)}</td>
    //                     </tr>
    //                     <tr>
    //                         <td>Zen</td>
    //                         <td>{pretyZen(cZen)}</td>
    //                     </tr>
    //                 </tbody>
    //             </table>
    //         </div>
    //         </div> 
    //         <div className='user_char_btn_wrapper'>
    //             <div className='user_char_res_warning'>
    //                 {isSuccess && <span className='res_tip_span_success'>{data.message}</span>}
    //                 {isError && <span className='res_tip_span_error'>{error.data.error}</span>}
    //             {!validateCharReset(cStatus, cLevel, cReset, cGrandReset, cZen) && 
    //                 // <div className='user_char_res_warning'>
    //                 <>
    //                     {cReset >= 20 ?
    //                         <p className='res_warn_p_max_res'><em>🔹</em> You have reached maximum Reset <em>🎉🎉</em></p>
    //                     :
    //                     <>
    //                         {!checkResLvl(cLevel, cReset, cGrandReset) &&
    //                             <span className='res_tip_span_error'>{tipResLvl(cLevel, cReset, cGrandReset)}</span>
    //                         }
    //                         {!checkZenRes(cZen, cReset, cGrandReset) &&
    //                             <span className='res_tip_span_error'>
    //                                 {tipZenRes(cZen, cReset, cGrandReset) &&
    //                                     <>
    //                                         ⛔ Required <em className='em_zen'>{pretyZen(tipZenRes(cZen, cReset, cGrandReset))} Zen</em> more!
    //                                     </>
    //                                 }
    //                             </span>
    //                         }
    //                         {cStatus === 1 &&
    //                         <div className='user_char_res_warning'>⚠️Character should be offline!</div>
    //                         }
    //                     </>
    //                     }
    //                    </> 
    //                 // </div>
                    
    //             }
    //             </div>

                    
    //             <div className='user_char_btn_div'>
    //                 {!validateCharReset(cStatus, cLevel, cReset, cGrandReset, cZen) ?
    //                     <>{isLoading ? <SpinnerSmall/>
    //                         :
    //                         <button 
    //                         disabled={true}
    //                         className='user_char_btn_disabled'
    //                         >Make Reset</button>
    //                     }</>
    //                     : 
    //                     <>{isLoading ? <SpinnerSmall/>
    //                     :
    //                     <button 
    //                         disabled={false}
    //                         className='user_char_btn'
    //                         onClick={(e) => handlerReset(e)}
    //                     >Make Reset</button>
    //                     }</>
    //                 }
    //             </div>
    //         </div>
    //     </div>
    // );
}

export default UserCharCard;
