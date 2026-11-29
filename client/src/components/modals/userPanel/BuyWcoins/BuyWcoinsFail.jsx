import { useNavigate } from "react-router";
import { HOME_ROUTE } from "../../../../utils/constants";


const BuyWcoinsFail = () => {
    const navigate = useNavigate();

    return (
        <div className="buyWcoins_fail_container">
            <div className="buyWcoins_reply_wrapper">
                <p>Payment failed or was canceled. No WCoins were charged.</p>
                <button type="button" className="go_back_btn" onClick={() => navigate(HOME_ROUTE)}>
                    Ok
                </button>
            </div>
        </div>
    );
};

export default BuyWcoinsFail;
