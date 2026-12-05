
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
            exp: "+30x",
            drop: "+15%",
            state: vipBronze,
            setter: setVipBronze,
        },
        {
            id: "silver",
            title: "Silver VIP",
            exp: "+45x",
            drop: "+30%",
            state: vipSilver,
            setter: setVipSilver,
        },
        {
            id: "gold",
            title: "Gold VIP",
            exp: "+70x",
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
