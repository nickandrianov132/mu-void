import { Fragment } from "react";
import { NavLink } from "react-router";
import {
    ABOUT_ROUTE,
    DOWNLOAD_ROUTE,
    GUIDE_ROUTE,
    HOME_ROUTE,
    PUBLIC_MARKET_ROUTE,
    RANKINGS_ROUTE,
    REGISTRATION_ROUTE,
    RULES_ROUTE
} from "../utils/constants";
import Images from "../assets/Images";


const NAV_ITEMS = [
    { to: HOME_ROUTE, label: "Home", img: Images.home1, imgClass: "home_logo", alt: "home" },
    { to: ABOUT_ROUTE, label: "About", img: Images.book_open2, imgClass: "about_logo", alt: "about" },
    { to: DOWNLOAD_ROUTE, label: "Download", img: Images.download1, imgClass: "download_logo", alt: "download" },
    { to: REGISTRATION_ROUTE, label: "Registration", img: Images.register4, imgClass: "register_logo", alt: "register" },
    { to: PUBLIC_MARKET_ROUTE, label: "Market", img: Images.map_market, imgClass: "market_logo", alt: "market" },
    { to: GUIDE_ROUTE, label: "Guide", img: Images.book1, imgClass: "guide_logo", alt: "guide" },
    { to: RANKINGS_ROUTE, label: "Rankings", img: Images.cross_sword_shield2, imgClass: "rankings_logo", alt: "rankings" },
    { to: RULES_ROUTE, label: "Rules", img: Images.rules1, imgClass: "rankings_logo", alt: "rules" },
];

const NavBar = () => {
    return (
        <div className="nav_container">
            <div className="nav_list">
                {NAV_ITEMS.map((item, idx) => (
                    <Fragment key={item.to}>
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? "nav_list_item_wraper active" : "nav_list_item_wraper"
                            }
                            to={item.to}
                        >
                            <img className={item.imgClass} src={item.img} alt={item.alt} />
                            <span className="span">{item.label}</span>
                        </NavLink>
                        {idx < NAV_ITEMS.length - 1 && (
                            <img className="line_separator" src={Images.vertical_sep2} alt="" />
                        )}
                    </Fragment>
                ))}
            </div>
        </div>
    );
};

export default NavBar;
