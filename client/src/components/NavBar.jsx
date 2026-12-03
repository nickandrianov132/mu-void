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
import { useDispatch, useSelector } from "react-redux";
import { toggleMobileAuth } from "../store/slices/authSlice";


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
    const dispatch = useDispatch();
    const isAuth = useSelector((state) => Boolean(state.user.accessToken));
    const isOpen = useSelector((state) => state.user.isMobileAuthOpen);
    const { accName } = useSelector((state) => state.userInfo);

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
             {/* Выделенная кнопка перехода на форум */}
                <a
                    href="https://forum.mu-void.com"
                    target="_blank"
                    rel="noreferrer"
                    className="nav_list_item_wraper forum_nav_btn"
                >
                    <svg
                        className="forum_icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <span className="span">Forum</span>
                </a>

            {/* Кнопка только для мобильных экранов (на ПК скрыта через CSS) */}
            <button
                type="button"
                className={`mobile_account_btn ${isOpen ? "active" : ""}`}
                onClick={(e) => {
                    e.stopPropagation();
                    dispatch(toggleMobileAuth())
                }}
            >
               <span className="btn_arrow">▾</span>
                <div className="btn_text_wrap">
                    {/* <span className="btn_title">{isAuth ? "User" : "Sign In"}</span> */}
                    <span className="btn_sub">{isAuth ? accName : "Sign In"}</span>
                </div>
            </button>
        </div>
    );
};

export default NavBar;
