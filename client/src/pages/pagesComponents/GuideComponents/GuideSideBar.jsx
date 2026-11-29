import { Link, useNavigate } from "react-router";
import { GUIDE_CASTLE_SIEGE_INFO, GUIDE_CLASSES_INFO, GUIDE_DROP_BC_INFO, GUIDE_DROP_BOSS_CRYWOLF_INFO, GUIDE_DROP_BOSS_KUNDUN_INFO, GUIDE_DROP_BOSS_MAYA_INFO, GUIDE_DROP_BOSS_MEDUSA_INFO, GUIDE_DROP_BOSS_SELUPAN_INFO, GUIDE_DROP_BOX_INFO, GUIDE_DROP_BOX_OF_KUNDUN_INFO, GUIDE_DROP_CC_INFO, GUIDE_DROP_DG_INFO, GUIDE_DROP_DS_INFO, GUIDE_DROP_DUNGEON_EVENT_INFO, GUIDE_DROP_IF_INFO, GUIDE_DROP_MINI_BOSSES_INFO, GUIDE_GOLDENMOBS_INFO, GUIDE_GRAND_RESETS_INFO, GUIDE_LORENDEEP_INFO, GUIDE_MOSS_INFO, GUIDE_MUUN_EVENT_INFO, GUIDE_RESETS_INFO, GUIDE_SANTA_INFO, GUIDE_SET_ITEMS_INFO, GUIDE_WHITE_WIZARD_INFO } from "../../../utils/constants";


import { NavLink } from 'react-router-dom';

const GUIDE_LINKS = [
    { to: GUIDE_CLASSES_INFO, label: 'Classes Info' },
    { to: GUIDE_RESETS_INFO, label: 'Reset System' },
    { to: GUIDE_GRAND_RESETS_INFO, label: 'Grand Reset System' },
    { to: GUIDE_SET_ITEMS_INFO, label: 'Ancient Sets Info' },
    { to: GUIDE_DROP_BOX_INFO, label: 'Drop from boxes' },
    { to: GUIDE_GOLDENMOBS_INFO, label: 'Golden Monsters' },
    { to: GUIDE_DROP_BOX_OF_KUNDUN_INFO, label: 'Box of Kundun' },
    { to: GUIDE_DROP_DUNGEON_EVENT_INFO, label: 'Dungeon Event' },
    { to: GUIDE_DROP_MINI_BOSSES_INFO, label: 'Mini Bosses' },
    { to: GUIDE_DROP_BOSS_KUNDUN_INFO, label: 'Kalima Boss Kundun' },
    { to: GUIDE_DROP_BOSS_SELUPAN_INFO, label: 'Boss Selupan' },
    { to: GUIDE_DROP_BOSS_MEDUSA_INFO, label: 'Boss Medusa' },
    { to: GUIDE_DROP_BOSS_CRYWOLF_INFO, label: 'CryWolf Event' },
    { to: GUIDE_DROP_BOSS_MAYA_INFO, label: 'Kanturu Maya Event' },
    { to: GUIDE_DROP_DS_INFO, label: 'Devil Square' },
    { to: GUIDE_DROP_BC_INFO, label: 'Blood Castle' },
    { to: GUIDE_DROP_CC_INFO, label: 'Chaos Castle' },
    { to: GUIDE_DROP_DG_INFO, label: 'Doppelganger' },
    { to: GUIDE_DROP_IF_INFO, label: 'Imperial Fortress' },
    { to: GUIDE_LORENDEEP_INFO, label: 'Loren Event' },
    { to: GUIDE_MOSS_INFO, label: 'Moss Gambler' },
    { to: GUIDE_SANTA_INFO, label: 'Santa Event' },
    { to: GUIDE_WHITE_WIZARD_INFO, label: 'White Wizard Event' },
    { to: GUIDE_CASTLE_SIEGE_INFO, label: 'Castle Siege' },
    { to: GUIDE_MUUN_EVENT_INFO, label: 'Muun Event' },
];

const GuideSideBar = () => {
    return (
        <aside className="guide_sidebar_container">
            <ul className="guide_ul">
                {GUIDE_LINKS.map((item) => (
                    <li key={item.to} className="guide_li">
                        <NavLink 
                            to={item.to} 
                            className={({ isActive }) => isActive ? 'guide_li active' : 'guide_li'}
                        >
                            <span className="guide_icon">✧</span>
                            <span className="guide_text">{item.label}</span>
                        </NavLink>
                    </li>
                ))}
            </ul>
        </aside>
    );
};

export default GuideSideBar;


// const GuideSideBar = () => {
//     const navigate = useNavigate()
//     return (
//         <div className="guide_sidebar_container">
//             <ul className="guide_ul">
//                 <li className="guide_li">
//                     <Link to={GUIDE_CLASSES_INFO}>✧ Classes Info</Link>
//                 </li>

//                 {/* <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_CLASSES_INFO)}
//                 >✧ Classes Info</li> */}
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_RESETS_INFO)}
//                 >✧ Reset System</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_GRAND_RESETS_INFO)}
//                 >✧ Grand Reset System</li>
//                 <li className="guide_li">
//                     <Link to={GUIDE_SET_ITEMS_INFO}>✧ Ancient Sets Info</Link>
//                 </li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_BOX_INFO)}
//                 >✧ Drop from boxes</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_GOLDENMOBS_INFO)}
//                 >✧ Golden Monsters</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_BOX_OF_KUNDUN_INFO)}
//                 >✧ Box of Kundun</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_DUNGEON_EVENT_INFO)}
//                 >✧ Dungeon Event</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_MINI_BOSSES_INFO)}
//                 >✧ Mini Bosses</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_BOSS_KUNDUN_INFO)}
//                 >✧ Kalima Boss Kundun</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_BOSS_SELUPAN_INFO)}
//                 >✧ Boss Selupan</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_BOSS_MEDUSA_INFO)}
//                 >✧ Boss Medusa</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_BOSS_CRYWOLF_INFO)}
//                 >✧ CryWolf Event</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_BOSS_MAYA_INFO)}
//                 >✧ Kanturu Maya Event</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_DS_INFO)}
//                 >✧ Devil Square</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_BC_INFO)}
//                 >✧ Blood Castle</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_CC_INFO)}
//                 >✧ Chaos Castle</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_DG_INFO)}
//                 >✧ Doppelganger</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_DROP_IF_INFO)}
//                 >✧ Imperial Fortress</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_LORENDEEP_INFO)}
//                 >✧ Loren Event</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_MOSS_INFO)}
//                 >✧ Moss Gambler</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_SANTA_INFO)}
//                 >✧ Santa Event</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_WHITE_WIZARD_INFO)}
//                 >✧ White Wizard Event</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_CASTLE_SIEGE_INFO)}
//                 >✧ Castle Siege</li>
//                 <li 
//                     className="guide_li"
//                     onClick={() => navigate(GUIDE_MUUN_EVENT_INFO)}
//                 >✧ Muun Event</li>
//             </ul>
//         </div>
//     );
// }

// export default GuideSideBar;
