
import { NavLink } from "react-router";
import { DOWNLOAD_ROUTE, HOME_ROUTE } from "../../../utils/constants";

const RegSuccess = () => {
    return (
        <div className="registration_success_container">
            <div className="reg_success_icon">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
            </div>

            <h2 className="reg_success_p">Account successfully created!</h2>

            <p className="reg_success_sub">
                You can now download the game client and start voting for the server to earn{" "}
                <span>free WCoins</span>!
            </p>

            <div className="reg_success_actions">
                <NavLink className="success_link primary" to={`/${DOWNLOAD_ROUTE}`}>
                    Registration
                </NavLink>
                <NavLink className="success_link secondary" to={`/${HOME_ROUTE}`}>
                    Go to Home
                </NavLink>
            </div>
        </div>
    );
};

export default RegSuccess;
