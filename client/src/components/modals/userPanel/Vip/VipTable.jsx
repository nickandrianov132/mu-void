// import { useState } from "react";
// import useVipCost from "../../../../customHooks/useVipCost";
// import { useFetchAccountInfoQuery, useUserBuyVipMutation } from "../../../../services/userApi";
// import { useEffect } from "react";
// import SpinnerSmall from "../../../SpinnerSmall";

// const VipTable = () => {
//     // const [dur, setDur] = useState(false)
//     const {data: userInfo, isSuccess, isError, isLoading} = useFetchAccountInfoQuery()
//     const [userBuyVip, {data: vipData, error: vipErr, isSuccess: vipIsSuccess, isError: vipIsError, isLoading: vipIsLoading}] = useUserBuyVipMutation()
//     const [vipBronze, setVipBronze] = useVipCost({type: 1, days: 7, price: 300})
//     const [vipSilver, setVipSilver] = useVipCost({type: 2, days: 7, price: 500})
//     const [vipGold, setVipGold] = useVipCost({type: 3, days: 7, price: 700})
//     // console.log(userInfo);
//     // console.log(vipData);
//     // useEffect(() => {
//     //     setDur(true)
//     //     setTimeout(() => {
//     //         setDur(false)
//     //     },2000)
//     // }, [vipData])

//     // console.log(vipData);
//     // console.log(isSuccess);
//     // console.log(new Date().toString());
//     function selectHandler(e) {
//         // console.log(e.target.name);
//         // console.log(e.target.value);
//         if(e.target.name == 'bronze') {
//             setVipBronze(e.target.name, e.target.value)
//         }
//         if(e.target.name == 'silver') {
//             setVipSilver(e.target.name, e.target.value)
//         }
//         if(e.target.name == 'gold') {
//             setVipGold(e.target.name, e.target.value)
//         }
//     }

//     async function vipBuyHandler(e) {
//         if(e.target.id === "bronze") {
//             await userBuyVip({
//                 name: userInfo.accName,
//                 days: vipBronze.days,
//                 type: vipBronze.type
//             })
//         }
//         if(e.target.id === "silver") {
//             await userBuyVip({
//                 name: userInfo.accName,
//                 days: vipSilver.days,
//                 type: vipSilver.type
//             })
//         }
//         if(e.target.id === "gold") {
//             await userBuyVip({
//                 name: userInfo.accName,
//                 days: vipGold.days,
//                 type: vipGold.type
//             })
//         }
        
//     }

//     return (
//         <table className="vip_table">
//             <thead>
//                 <tr>
//                     <th className="th_bronze">Bronze VIP</th>
//                     <th className="th_silver">Silver VIP</th>
//                     <th className="th_gold">Gold VIP</th>
//                 </tr>
//             </thead>
//             <tbody>
//                 <tr>
//                     <td>Exp: +50x</td>
//                     <td>Exp: +80x</td>
//                     <td>Exp: +150x</td>
//                 </tr>
//                 <tr>
//                     <td>Drop: +15%</td>
//                     <td>Drop: +35%</td>
//                     <td>Drop: +50%</td>
//                 </tr>
//                 <tr>
//                     <td>
//                         <select 
//                             name="bronze" 
//                             className="vip_select"
//                             onChange={(e) => selectHandler(e)}
//                         >
//                             <option value="7">7 days</option>
//                             <option value="14">14 days</option>
//                             <option value="30">30 days</option>
//                         </select>
//                     </td>
//                     <td>
//                         <select 
//                             name="silver" 
//                             className="vip_select"
//                             onChange={(e) => selectHandler(e)}
//                         >
//                             <option value="7">7 days</option>
//                             <option value="14">14 days</option>
//                             <option value="30">30 days</option>
//                         </select>
//                     </td>
//                     <td>
//                         <select 
//                             name="gold" 
//                             className="vip_select"
//                             onChange={(e) => selectHandler(e)}
//                         >
//                             <option value="7">7 days</option>
//                             <option value="14">14 days</option>
//                             <option value="30">30 days</option>
//                         </select>
//                     </td>
//                 </tr>
//                 <tr>
//                     <td>{vipBronze.price} WCoins</td>
//                     <td>{vipSilver.price} WCoins</td>
//                     <td>{vipGold.price} WCoins</td>
//                 </tr>
//                 <tr className="vip_btn_row">
//                     <td className="td_btn_vipBuy">
//                         <button
//                         id="bronze" 
//                         className="vip_table_btn"
//                         onClick={(e) => vipBuyHandler(e)}
//                         >Buy</button>
//                     </td>
//                     <td>
//                         <button
//                         id="silver" 
//                         className="vip_table_btn"
//                         onClick={(e) => vipBuyHandler(e)}
//                         >Buy</button>
//                     </td>
//                     <td className="td_btn_vipBuy">
//                         <button
//                         id="gold" 
//                         className="vip_table_btn"
//                         onClick={(e) => vipBuyHandler(e)}
//                         >Buy</button>
//                     </td>
//                 </tr>
//                 <tr>
//                     <td colSpan={3}>
//                         {vipIsSuccess && <span className="vip_td_em_tip">{vipData[0].RESULT}</span>}
//                     </td>
//                 </tr>
//             </tbody>
//         </table>
//     );
// }

// export default VipTable;


import useVipCost from "../../../../customHooks/useVipCost";
import { useFetchAccountInfoQuery, useUserBuyVipMutation } from "../../../../services/userApi";
import SpinnerSmall from "../../../SpinnerSmall";

const VipTable = () => {
    const { data: userInfo } = useFetchAccountInfoQuery();
    const [userBuyVip, { data: vipData, error: vipErr, isSuccess: vipIsSuccess, isError: vipIsError, isLoading: vipIsLoading }] = useUserBuyVipMutation();

    const [vipBronze, setVipBronze] = useVipCost({ type: 1, days: 7, price: 300 });
    const [vipSilver, setVipSilver] = useVipCost({ type: 2, days: 7, price: 500 });
    const [vipGold, setVipGold] = useVipCost({ type: 3, days: 7, price: 700 });

    const tiers = [
        {
            id: "bronze",
            title: "Bronze VIP",
            exp: "+50x",
            drop: "+15%",
            state: vipBronze,
            setter: setVipBronze,
        },
        {
            id: "silver",
            title: "Silver VIP",
            exp: "+80x",
            drop: "+35%",
            state: vipSilver,
            setter: setVipSilver,
        },
        {
            id: "gold",
            title: "Gold VIP",
            exp: "+150x",
            drop: "+50%",
            state: vipGold,
            setter: setVipGold,
            featured: true,
        },
    ];

    function selectHandler(e) {
        const { name, value } = e.target;
        if (name === "bronze") setVipBronze(name, value);
        if (name === "silver") setVipSilver(name, value);
        if (name === "gold") setVipGold(name, value);
    }

    async function vipBuyHandler(tier) {
        if (!userInfo?.accName) return;
        await userBuyVip({
            name: userInfo.accName,
            days: tier.state.days,
            type: tier.state.type,
        });
    }

    return (
        <div className="vip_cards_wrapper">
            <div className="vip_cards_grid">
                {tiers.map((tier) => (
                    <div key={tier.id} className={`vip_card tier_${tier.id} ${tier.featured ? "featured" : ""}`}>
                        <div className="vip_card_header">
                            <h4>{tier.title}</h4>
                        </div>

                        <div className="vip_card_body">
                            <div className="vip_perks">
                                <div className="perk_row">
                                    <span>Experience</span>
                                    <b>{tier.exp}</b>
                                </div>
                                <div className="perk_row">
                                    <span>Item Drop</span>
                                    <b>{tier.drop}</b>
                                </div>
                            </div>

                            <div className="vip_select_group">
                                <label htmlFor={`vip_select_${tier.id}`}>Duration</label>
                                <select
                                    id={`vip_select_${tier.id}`}
                                    name={tier.id}
                                    className="vip_select"
                                    value={tier.state.days}
                                    onChange={selectHandler}
                                >
                                    <option value="7">7 days</option>
                                    <option value="14">14 days</option>
                                    <option value="30">30 days</option>
                                </select>
                            </div>

                            <div className="vip_price_box">
                                <span className="price_amount">{tier.state.price}</span>
                                <span className="price_currency">WCoins</span>
                            </div>

                            <button
                                id={tier.id}
                                type="button"
                                disabled={vipIsLoading}
                                className="vip_table_btn"
                                onClick={() => vipBuyHandler(tier)}
                            >
                                {vipIsLoading ? <SpinnerSmall /> : "Buy VIP"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {vipIsSuccess && vipData?.[0]?.RESULT && (
                <div className="vip_result_banner success">
                    <span className="vip_td_em_tip">{vipData[0].RESULT}</span>
                </div>
            )}
            {vipIsError && (
                <div className="vip_result_banner error">
                    <span>{vipErr?.data?.error || "Transaction failed"}</span>
                </div>
            )}
        </div>
    );
};

export default VipTable;
