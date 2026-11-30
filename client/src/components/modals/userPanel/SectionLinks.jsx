import { NavLink, useNavigate } from "react-router";
import { ACCOUNT_VIP_ROUTE, ACCOUNT_VOTE_ROUTE, BUY_WCOINS } from "../../../utils/constants";
import { GiCoins, GiTwoCoins } from "react-icons/gi";
import { closeMobileAuth } from "../../../store/slices/authSlice";
import { useDispatch } from "react-redux";

const SectionLinks = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    return (
        <div className="user_panel_links">
                {/* <a className="link-vote" href="#">Vote & get WCoins</a> */}
                <NavLink 
                    className="link-vote" 
                    to={ACCOUNT_VOTE_ROUTE}
                    onClick={() => dispatch(closeMobileAuth())}
                 >Vote & get WCoins <GiTwoCoins className="coins_icon" /></NavLink>
                <NavLink 
                    className="link-vip" 
                    to={ACCOUNT_VIP_ROUTE}
                    onClick={() => dispatch(closeMobileAuth())}    
                >Buy VIP</NavLink>
                <a 
                    className="link-discord" 
                    href="https://discord.gg/KsGcweAuCA" 
                    target="_blank"
                    onClick={() => dispatch(closeMobileAuth())}
                >Discord</a>
                <NavLink className="link-buyWcoins" to={BUY_WCOINS} onClick={() => dispatch(closeMobileAuth())} >Buy WCoins!</NavLink>
                {/* <a className="link-bug" href="#">Report bug</a>  */}
        </div>
    );
}

export default SectionLinks;

