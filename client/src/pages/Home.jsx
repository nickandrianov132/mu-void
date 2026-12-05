import HomeContent from "./pagesComponents/HomeComp/HomeContent";
import Images from "../assets/Images";

const Home = () => {

    return (
<div className="home_container">
    <HomeContent
        title="🔥 SERVER IS LIVE!"
        date="05.12.2026"
        sideImage={Images.opening_sum_img}
    >
        <div className="description_list">
            {/* Плашка статуса открытия */}
            <div className="obt_highlight_banner">
                <h3 className="obt_banner_title">🚀 Grand Opening — Server Is Now LIVE!</h3>
                <p className="obt_banner_text">
                    The <span className="hl_green">MU-Void Dynamic x250</span> server is{" "}
                    <span className="hl_gold">officially ONLINE</span>!{" "}
                    Create your account, download the client, and jump into the race for the top right now.
                </p>
                <p className="obt_banner_note">
                    Season 9 Classic (No Pentagrams / No Elementals) | Dynamic Exp: x250 - x100 | Max Stats: 32,000
                </p>
                <div className="obt_grand_opening">
                    🏰 Castle Siege: Wed &amp; Sun at 18:00 UTC — Twice a week to prevent castle monopolies!
                </div>
            </div>

            <h3 className="description_item_h3">
                ⚔️ Welcome to the ultimate anti-monopoly MU experience! ⚔️
            </h3>

            <p className="description_item_p">
                <b className="item_bold">What is MU-Void?</b> We have engineered a unique{" "}
                <span className="hl_accent">Dynamic x250 Classic-Style Concept</span>. It is built on a smooth,
                modern <span className="hl_cyan">Season 9 Engine</span>, fully optimized to deliver pure nostalgic PvP
                and fair, long-term competition without overcomplicated late-season customs.
            </p>

            <p className="description_item_p">
                <b className="item_bold">Pure Balanced Mechanics (No Elemental):</b> To bring back authentic tactical
                PvP, we have completely removed{" "}
                <span className="hl_accent">Pentagrams, Errtels, elemental damage</span>, and confusing end-game
                systems. No bloated mechanics — just pure, fair character vs. character mastery!
            </p>

            {/* Карточка наград за Reset и Grand Reset */}
            <div className="rewards_showcase_card">
                <div className="res_gr__img_wrapper">
                    <img className="home_res_gr_img" src={Images.res_rewards} alt="10th Reset Rewards" />
                    <img className="home_res_gr_img" src={Images.gr_rewards} alt="1st Grand Reset Rewards" />
                </div>

                <div className="rewards_showcase_text">
                    <h4 className="rewards_showcase_title">
                        👑 Progressive Reset Rewards &amp; Master Tree Revolution
                    </h4>
                    <p>
                        Regular Master Level grinding is <b>DISABLED</b>.{" "}
                        <span className="hl_accent">
                            Grand Resets are now the ONLY way to get Master Points (+50 per GR)!
                        </span>
                    </p>

                    <div className="reward_tier_row">
                        <span>
                            <b>Reach 10 Resets</b> to get a mid-tier{" "}
                            <span className="hl_green">Excellent Weapon +11</span>
                        </span>
                        <a
                            className="link_guide"
                            href="https://www.mu-void.com/guide/resets_info"
                            target="_blank"
                            rel="noreferrer"
                        >
                            👉 Reset guide
                        </a>
                    </div>

                    <div className="reward_tier_row">
                        <span>
                            <b>Reach 30 Resets (Grand Reset)</b> to claim an{" "}
                            <span className="hl_epic">Excellent TOP Tier-380 PvP Weapon +11</span>
                        </span>
                        <a
                            className="link_guide"
                            href="https://www.mu-void.com/guide/grand_resets_info"
                            target="_blank"
                            rel="noreferrer"
                        >
                            👉 GR guide
                        </a>
                    </div>

                    <p className="rewards_safe_note">🛡️ Your gear is completely safe during GR.</p>
                </div>
            </div>

            <p className="description_item_p">
                <b className="item_bold">Basic Skills in Shop:</b> All basic skills for <code>/offexp</code> — Fire
                Burst, Dark Side, Dragon Roar, Twisting Slash, Evil Spirits, and Flame — are available{" "}
                <span className="hl_accent">in Lorencia Shops</span>!
            </p>

            <p className="description_item_p">
                <b className="item_bold">Anti-Oneshot Combat Balance:</b> To eliminate classic speed bugs and frustrating
                one-click PvP, every class has a strict <span className="hl_accent">Attack Speed Cap</span> from stats.
                To break the limit, you must progress through weapons — higher-tier gear scales massively, boosting your
                attack speed up to +250 AS (Top Weapons)!
            </p>

            <p className="description_item_p">
                <b className="item_bold">Phased Ancient Sets System:</b> We have completely overhauled all Ancient sets
                — there are NO useless sets anymore! To ensure a fair early game, drops are split into phases: only{" "}
                <span className="hl_accent">Tier 1 Ancient</span> sets drop initially, while{" "}
                <span className="hl_accent">Tier 2 Ancient</span> sets unlock globally only after the first Grand Reset
                is completed on the server!
            </p>
        </div>
    </HomeContent>
</div>


        // <div className="home_container">
        //     <HomeContent
        //         title="🔥 GRAND OPENING!"
        //         date="05.12.2026"
        //         sideImage={Images.opening_dl_bg}
        //     >
        //         <div className="description_list">
        //             {/* Плашка анонса открытия */}
        //             <div className="obt_highlight_banner">
        //                 <h3 className="obt_banner_title">Official Grand Opening!</h3>
        //                 <p className="obt_banner_text">
        //                     The <span className="hl_green">MU-Void Dynamic x250</span> server officially launches on{" "}
        //                     <span className="hl_gold">December 5<sup>th</sup> at 16:00 (UTC)</span>!{" "}
        //                     Create your account, download the client, and join the race from the very first second.
        //                 </p>
        //                 <p className="obt_banner_note">
        //                     Season 9 Classic (No Pentagrams / No Elementals) | Dynamic Exp: x250 - x100 | Max Stats: 32,000
        //                 </p>
        //                 <div className="obt_grand_opening">
        //                     🏰 Castle Siege: Wed &amp; Sun at 18:00 UTC — Twice a week to prevent castle monopolies!
        //                 </div>
        //             </div>

        //             {/* Выделенная секция про вайп ОБТ персонажей */}
        //             <div
        //                 className="obt_highlight_banner"
        //                 style={{
        //                     border: "1px solid rgba(255, 85, 85, 0.55)",
        //                     background: "linear-gradient(180deg, rgba(120, 20, 20, 0.28) 0%, rgba(25, 15, 15, 0.45) 100%)",
        //                     marginTop: "12px",
        //                 }}
        //             >
        //                 <h4 className="obt_banner_title" style={{ color: "#ff6b6b" }}>
        //                     ⚠️ OBT Wipe Notice — Clean Start!
        //                 </h4>
        //                 <p className="obt_banner_text">
        //                     All <span className="hl_accent">Open Beta (OBT) characters</span> will be permanently{" "}
        //                     <span className="hl_gold">deleted on December 4<sup>th</sup> at 18:00 (UTC)</span> — 24 hours
        //                     before the Grand Opening to ensure a 100% fair start for everyone.
        //                 </p>
        //                 <p className="obt_banner_note">
        //                     ✅ Your registered account and all <b>WCoins earned from voting</b> will remain completely safe!
        //                 </p>
        //             </div>

        //             <h3 className="description_item_h3">
        //                 ⚔️ Welcome to the ultimate anti-monopoly MU experience! ⚔️
        //             </h3>

        //             <p className="description_item_p">
        //                 <b className="item_bold">What is MU-Void?</b> We have completely engineered a unique{" "}
        //                 <span className="hl_accent">Dynamic x250 Classic-Style Concept</span>. It is built on a smooth,
        //                 modern <span className="hl_cyan">Season 9 Engine</span>, but fully optimized to deliver pure
        //                 nostalgic PvP and fair, long-term competition without overcomplicated late-season customs.
        //             </p>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Pure Balanced Mechanics (No Elemental):</b> To bring back authentic
        //                 tactical PvP, we have completely removed{" "}
        //                 <span className="hl_accent">Pentagrams, Errtels, elemental damage</span>, and confusing end-game
        //                 systems. No bloated mechanics — just pure, fair character vs character mastery!
        //             </p>

        //             {/* Карточка наград за Reset и Grand Reset */}
        //             <div className="rewards_showcase_card">
        //                 <div className="res_gr__img_wrapper">
        //                     <img className="home_res_gr_img" src={Images.res_rewards} alt="10th Reset Rewards" />
        //                     <img className="home_res_gr_img" src={Images.gr_rewards} alt="1st Grand Reset Rewards" />
        //                 </div>

        //                 <div className="rewards_showcase_text">
        //                     <h4 className="rewards_showcase_title">
        //                         👑 Progressive Reset Rewards &amp; Master Tree Revolution
        //                     </h4>
        //                     <p>
        //                         Regular Master Level grinding is <b>DISABLED</b>.{" "}
        //                         <span className="hl_accent">
        //                             Grand Resets are now the ONLY way to get Master Points (+50 per GR)!
        //                         </span>
        //                     </p>

        //                     <div className="reward_tier_row">
        //                         <span>
        //                             <b>Reach 10 Resets</b> to get a mid-tier{" "}
        //                             <span className="hl_green">Excellent Weapon +11</span>
        //                         </span>
        //                         <a
        //                             className="link_guide"
        //                             href="https://www.mu-void.com/guide/resets_info"
        //                             target="_blank"
        //                             rel="noreferrer"
        //                         >
        //                             👉 Reset guide
        //                         </a>
        //                     </div>

        //                     <div className="reward_tier_row">
        //                         <span>
        //                             <b>Reach 30 Resets (Grand Reset)</b> to claim an{" "}
        //                             <span className="hl_epic">Excellent TOP Tier-380 PvP Weapon +11</span>
        //                         </span>
        //                         <a
        //                             className="link_guide"
        //                             href="https://www.mu-void.com/guide/grand_resets_info"
        //                             target="_blank"
        //                             rel="noreferrer"
        //                         >
        //                             👉 GR guide
        //                         </a>
        //                     </div>

        //                     <p className="rewards_safe_note">🛡️ Your gear is completely safe during GR.</p>
        //                 </div>
        //             </div>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Basic Skills in shop:</b> All basic skills for /offexp — Fire Burst,
        //                 Dark Side, Dragon Roar, Twisting Slash, Evil Spirits, Flame are available{" "}
        //                 <span className="hl_accent">in Lorencia Shops</span>!
        //             </p>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Anti-Oneshot Combat Balance:</b> To eliminate classic speed bugs and
        //                 frustrating one-click PvP, every class has a strict{" "}
        //                 <span className="hl_accent">Attack Speed Cap</span> from stats. To break the limit, you must
        //                 progress through weapons — higher tier gear scales massively, boosting your attack speed up to
        //                 +250AS (Top Weapons)!
        //             </p>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Phased Ancient Sets System:</b> We have completely overhauled all
        //                 Ancient sets — there are NO useless sets anymore! To ensure a fair early game, the drop is split
        //                 into phases: only <span className="hl_accent">Tier 1 Ancient</span> sets drop initially, while{" "}
        //                 <span className="hl_accent">Tier 2 Ancient</span> sets unlock globally only after the first Grand
        //                 Reset is made on the server!
        //             </p>
        //         </div>
        //     </HomeContent>
        // </div>





        // <div className="home_container">
        //     <HomeContent
        //         title="🔥 GRAND OPENING!"
        //         date="05.12.2026"
        //         sideImage={Images.opening_dl_bg} // Не забудьте заменить картинку в Images, если нужно
        //     >
        //         <div className="description_list">
        //             {/* Плашка анонса открытия */}
        //             <div className="obt_highlight_banner">
        //                 <h3 className="obt_banner_title">Official Grand Opening!</h3>
        //                 <p className="obt_banner_text">
        //                     The <span className="hl_green">MU-Void Dynamic x250</span> server officially launches on{" "}
        //                     <span className="hl_gold">December 5<sup>th</sup> at 16:00 (UTC)</span>!{" "}
        //                     Create your account, download the client, and join the race from the very first second.
        //                 </p>
        //                 <p className="obt_banner_note">
        //                     Dynamic Exp: x250 - x100 | Max Stats: 32,000 | Offline Leveling from Lv. 1!
        //                 </p>
        //                 <div className="obt_grand_opening">
        //                     🏰 Castle Siege: Wed &amp; Sun at 18:00 UTC — Twice a week to prevent castle monopolies!
        //                 </div>
        //             </div>

        //             <h3 className="description_item_h3">
        //                 ⚔️ Welcome to the ultimate anti-monopoly MU experience! ⚔️
        //             </h3>

        //             <p className="description_item_p">
        //                 <b className="item_bold">What is MU-Void?</b> We have completely engineered a unique{" "}
        //                 <span className="hl_accent">Dynamic x250 Classic-Style Concept</span>. It is built on a smooth,
        //                 modern <span className="hl_cyan">Season 9 Engine</span>, but fully optimized to deliver pure
        //                 nostalgic PvP and fair, long-term competition without overcomplicated late-season customs.
        //             </p>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Pure Balanced Mechanics (No Elemental):</b> To bring back authentic
        //                 tactical PvP, we have completely removed{" "}
        //                 <span className="hl_accent">Pentagrams, Errtels, elemental damage</span>, and confusing end-game
        //                 systems. No bloated mechanics — just pure, fair character vs character mastery!
        //             </p>

        //             {/* Карточка наград за Reset и Grand Reset */}
        //             <div className="rewards_showcase_card">
        //                 <div className="res_gr__img_wrapper">
        //                     <img className="home_res_gr_img" src={Images.res_rewards} alt="10th Reset Rewards" />
        //                     <img className="home_res_gr_img" src={Images.gr_rewards} alt="1st Grand Reset Rewards" />
        //                 </div>

        //                 <div className="rewards_showcase_text">
        //                     <h4 className="rewards_showcase_title">
        //                         👑 Progressive Reset Rewards &amp; Master Tree Revolution
        //                     </h4>
        //                     <p>
        //                         Regular Master Level grinding is <b>DISABLED</b>.{" "}
        //                         <span className="hl_accent">
        //                             Grand Resets are now the ONLY way to get Master Points (+50 per GR)!
        //                         </span>
        //                     </p>

        //                     <div className="reward_tier_row">
        //                         <span>
        //                             <b>Reach 10 Resets</b> to get a mid-tier{" "}
        //                             <span className="hl_green">Excellent Weapon +11</span>
        //                         </span>
        //                         <a
        //                             className="link_guide"
        //                             href="https://www.mu-void.com/guide/resets_info"
        //                             target="_blank"
        //                             rel="noreferrer"
        //                         >
        //                             👉 Reset guide
        //                         </a>
        //                     </div>

        //                     <div className="reward_tier_row">
        //                         <span>
        //                             <b>Reach 30 Resets (Grand Reset)</b> to claim an{" "}
        //                             <span className="hl_epic">Excellent TOP Tier-380 PvP Weapon +11</span>
        //                         </span>
        //                         <a
        //                             className="link_guide"
        //                             href="https://www.mu-void.com/guide/grand_resets_info"
        //                             target="_blank"
        //                             rel="noreferrer"
        //                         >
        //                             👉 GR guide
        //                         </a>
        //                     </div>

        //                     <p className="rewards_safe_note">🛡️ Your gear is completely safe during GR.</p>
        //                 </div>
        //             </div>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Basic Skills in shop:</b> All basic skills for /offexp — Fire Burst,
        //                 Dark Side, Dragon Roar, Twisting Slash, Evil Spirits, Flame are available{" "}
        //                 <span className="hl_accent">in Lorencia Shops</span>!
        //             </p>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Anti-Oneshot Combat Balance:</b> To eliminate classic speed bugs and
        //                 frustrating one-click PvP, every class has a strict{" "}
        //                 <span className="hl_accent">Attack Speed Cap</span> from stats. To break the limit, you must
        //                 progress through weapons — higher tier gear scales massively, boosting your attack speed up to
        //                 +250AS (Top Weapons)!
        //             </p>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Phased Ancient Sets System:</b> We have completely overhauled all
        //                 Ancient sets — there are NO useless sets anymore! To ensure a fair early game, the drop is split
        //                 into phases: only <span className="hl_accent">Tier 1 Ancient</span> sets drop initially, while{" "}
        //                 <span className="hl_accent">Tier 2 Ancient</span> sets unlock globally only after the first Grand
        //                 Reset is made on the server!
        //             </p>
        //         </div>
        //     </HomeContent>
        // </div>

        
        // <div className="home_container">
        //     <HomeContent
        //         title="🚀 OPEN BETA TEST!"
        //         date="25.11.2026"
        //         sideImage={Images.obt_start_img}
        //     >
        //         <div className="description_list">
        //             {/* Плашка OBT анонса */}
        //             <div className="obt_highlight_banner">
        //                 <h3 className="obt_banner_title">Open Beta Test Launches Today!</h3>
        //                 <p className="obt_banner_text">
        //                     The <span className="hl_green">Open Beta Test (OBT Exp x2500)</span> officially begins{" "}
        //                     <span className="hl_gold">today, November 25 at 18:00 (UTC)</span>!{" "}
        //                     Create your account, download the client, and test your builds.
        //                 </p>
        //                 <p className="obt_banner_note">
        //                     During OBT Resets &amp; Grand Resets cost 1kk zen!
        //                 </p>
        //                 <div className="obt_grand_opening">
        //                     Grand Opening: December 5<sup>th</sup> 16:00 (UTC)
        //                 </div>
        //             </div>

        //             <h3 className="description_item_h3">
        //                 ⚔️ Welcome to the ultimate anti-monopoly MU experience! ⚔️
        //             </h3>

        //             <p className="description_item_p">
        //                 <b className="item_bold">What is MU-Void?</b> We have completely engineered a unique{" "}
        //                 <span className="hl_accent">Dynamic x250 Classic-Style Concept</span>. It is built on a smooth,
        //                 modern <span className="hl_cyan">Season 9 Engine</span>, but fully optimized to deliver pure
        //                 nostalgic PvP and fair, long-term competition without overcomplicated late-season customs.
        //             </p>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Pure Balanced Mechanics (No Elemental):</b> To bring back authentic
        //                 tactical PvP, we have completely removed{" "}
        //                 <span className="hl_accent">Pentagrams, Errtels, elemental damage</span>, and confusing end-game
        //                 systems. No bloated mechanics — just pure, fair character vs character mastery!
        //             </p>

        //             {/* Карточка наград за Reset и Grand Reset */}
        //             <div className="rewards_showcase_card">
        //                 <div className="res_gr__img_wrapper">
        //                     <img className="home_res_gr_img" src={Images.res_rewards} alt="10th Reset Rewards" />
        //                     <img className="home_res_gr_img" src={Images.gr_rewards} alt="1st Grand Reset Rewards" />
        //                 </div>

        //                 <div className="rewards_showcase_text">
        //                     <h4 className="rewards_showcase_title">
        //                         👑 Progressive Reset Rewards &amp; Master Tree Revolution
        //                     </h4>
        //                     <p>
        //                         Regular Master Level grinding is <b>DISABLED</b>.{" "}
        //                         <span className="hl_accent">
        //                             Grand Resets are now the ONLY way to get Master Points (+50 per GR)!
        //                         </span>
        //                     </p>

        //                     <div className="reward_tier_row">
        //                         <span>
        //                             <b>Reach 10 Resets</b> to get a mid-tier{" "}
        //                             <span className="hl_green">Excellent Weapon +11</span>
        //                         </span>
        //                         <a
        //                             className="link_guide"
        //                             href="https://www.mu-void.com/guide/resets_info"
        //                             target="_blank"
        //                             rel="noreferrer"
        //                         >
        //                             👉 Reset guide
        //                         </a>
        //                     </div>

        //                     <div className="reward_tier_row">
        //                         <span>
        //                             <b>Reach 30 Resets (Grand Reset)</b> to claim an{" "}
        //                             <span className="hl_epic">Excellent TOP Tier-380 PvP Weapon +11</span>
        //                         </span>
        //                         <a
        //                             className="link_guide"
        //                             href="https://www.mu-void.com/guide/grand_resets_info"
        //                             target="_blank"
        //                             rel="noreferrer"
        //                         >
        //                             👉 GR guide
        //                         </a>
        //                     </div>

        //                     <p className="rewards_safe_note">🛡️ Your gear is completely safe during GR.</p>
        //                 </div>
        //             </div>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Basic Skills in shop:</b> All basic skills for /offexp — Fire Burst,
        //                 Dark Side, Dragon Roar, Twisting Slash, Evil Spirits, Flame are available{" "}
        //                 <span className="hl_accent">in Lorencia Shops</span>!
        //             </p>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Anti-Oneshot Combat Balance:</b> To eliminate classic speed bugs and
        //                 frustrating one-click PvP, every class has a strict{" "}
        //                 <span className="hl_accent">Attack Speed Cap</span> from stats. To break the limit, you must
        //                 progress through weapons — higher tier gear scales massively, boosting your attack speed up to
        //                 +250AS (Top Weapons)!
        //             </p>

        //             <p className="description_item_p">
        //                 <b className="item_bold">Phased Ancient Sets System:</b> We have completely overhauled all
        //                 Ancient sets — there are NO useless sets anymore! To ensure a fair early game, the drop is split
        //                 into phases: only <span className="hl_accent">Tier 1 Ancient</span> sets drop initially, while{" "}
        //                 <span className="hl_accent">Tier 2 Ancient</span> sets unlock globally only after the first Grand
        //                 Reset is made on the server!
        //             </p>
        //         </div>
        //     </HomeContent>
        // </div>
    );
};

export default Home;



// import HomeContent from './pagesComponents/HomeComp/HomeContent';
// import Images from '../assets/Images';

// const Home = () => {

//     return (
//         <div className='home_container'>
//           <HomeContent 
//             title="🚀 OPEN BETA TEST! " 
//             date="25.11.2026" 
//             sideImage={Images.obt_start_img} 
//           >
//             <div className="description_list">
//               {/* CURRENT OBT BANNER */}
//               <div 
//                 className="description_item_p" 
//                 style={{ 
//                   border: '0.15em solid #33e766', 
//                   padding: '1em', 
//                   borderRadius: '0.3em', 
//                   backgroundColor: 'rgba(51, 231, 102, 0.06)', 
//                   textAlign: 'center', 
//                   margin: '0 0 1em 0' 
//                 }}
//               >
//                 <h3 style={{ margin: '0 0 0.3em 0', color: '#66f06f', fontSize: '1.3em', fontWeight: '800' }}>
//                   Open Beta Test Launches Today!
//                 </h3>
//                 <p style={{ margin: '0.2em 0', fontSize: '1.1em', color: '#fff' }}>
//                   The <span style={{ fontWeight: '700', color: '#66f06f' }}>Open Beta Test (OBT Exp x2500)</span> officially begins{' '}
//                   <span style={{ fontWeight: '700', color: '#e2d161' }}>today, November 25 at 18:00(UTC)</span>!{' '}
//                   Create your account, download the client, and test your builds. <br/><em style={{fontSize: '1em', color: '#28f6cd', fontStyle: 'normal' }}>During OBT Resets & Grand Resets coasts 1kk zen!</em><br/>
//                   <span style={{ fontWeight: '700', fontSize: '1.1em', color: '#fb333d' }}>Grand Opening December 5<sup>th</sup> 16:00 (UTC)</span>
//                 </p>
//               </div>



//               <h3 className="description_item_h3">⚔️ Welcome to the ultimate anti-monopoly MU experience! ⚔️</h3>

//               <p className="description_item_p">
//                 <b className="item_bold">What is MU-Void?</b> We have completely engineered a unique{' '}
//                 <span className="item_bold" style={{ color: '#ff5444', fontWeight: '700' }}>Dynamic x250 Classic-Style Concept</span>. 
//                 It is built on a smooth, modern <span className="item_bold" style={{ color: '#43daee' }}>Season 9 Engine</span>, 
//                 but fully optimized to deliver pure nostalgic PvP and fair, long-term competition without overcomplicated late-season customs.
//               </p>

//               <p className="description_item_p">
//                 <b className="item_bold">Pure Balanced Mechanics (No Elemental):</b> To bring back authentic tactical PvP, we have completely removed{' '}
//                 <span style={{ fontWeight: '700', color: '#ff704d' }}>Pentagrams, Errtels, elemental damage</span>, 
//                 and confusing end-game systems. No bloated mechanics — just pure, fair character vs character mastery!
//               </p>

//               <div 
//                 className="description_item_p" 
//                 style={{ 
//                   border: '0.1em dashed #43eeaa', 
//                   padding: '0.6em', 
//                   borderRadius: '0.3em', 
//                   backgroundColor: 'rgba(61, 189, 221, 0.08)', 
//                   margin: '15px 0' 
//                 }}
//                 >
//                 <div className='res_gr__img_wrapper'>
//                   <img className='home_res_gr_img' src={Images.res_rewards}/>
//                   <img className='home_res_gr_img' src={Images.gr_rewards}/>
//                 </div>
//                 <b className="item_bold" style={{ fontSize: '1.15em', color: '#43daee' }}>
//                   👑 Progressive Reset Rewards & Master Tree Revolution:
//                 </b>{' '}
//                 Regular Master Level grinding is <b>DISABLED</b>.{' '}
//                 <span className="item_bold" style={{ color: '#ff704d', fontWeight: '700' }}>
//                   Grand Resets are now the ONLY way to get Master Points (+50 per GR)!
//                 </span>
//                 <br />
//                 <b>Reach 10 Resets to get a mid-tier</b>{' '}
//                 <span className="item_bold" style={{ color: '#33e766' }}>Excellent Weapon +11.</span>
//                 <br />
//                 <a className="link_guide" href="https://www.mu-void.com/guide/resets_info" target="_blank" rel="noreferrer">
//                   👉 Reset reward guide
//                 </a>.
//                 <br />
//                 <b>Reach 30 Resets (Grand Reset)</b> to claim an{' '}
//                 <span className="item_bold" style={{ color: '#f674ff', fontWeight: '700' }}>
//                   Excellent TOP Tier-380 PvP Weapon +11.
//                 </span>
//                 <br />
//                 <a className="link_guide" href="https://www.mu-void.com/guide/grand_resets_info" target="_blank" rel="noreferrer">
//                   👉 GR reward guide
//                 </a>
//                 <br />
//                 <span style={{ color: '#e2d161' }}>Your gear is completely safe during GR.</span>
//               </div>

//               <p className="description_item_p">
//                 <b className="item_bold">Basic Skills in shop:</b> All basic skills for /offexp - Fire Burst, Dark Side, Dragon Roar, Twisting Slash, Evil Spirits, Flame are available{' '}
//                 <span className="item_bold" style={{ color: '#ff704d', fontWeight: '700' }}>in Lorencia Shops</span>!
//               </p>

//               <p className="description_item_p">
//                 <b className="item_bold">Anti-Oneshot Combat Balance:</b> To eliminate classic speed bugs and frustrating one-click PvP, every class has a strict{' '}
//                 <span className="item_bold" style={{ color: '#ff704d', fontWeight: '700' }}>Attack Speed Cap</span> from stats. 
//                 To break the limit, you must progress through weapons — higher tier gear scales massively, boosting your attack speed from up to +250AS (Top Weapons)!
//               </p>

//               <p className="description_item_p">
//                 <b className="item_bold">Phased Ancient Sets System:</b> We have completely overhauled all Ancient sets — there are NO useless sets anymore! 
//                 To ensure a fair early game, the drop is split into phases: only{' '}
//                 <span className="item_bold" style={{ color: '#ff704d', fontWeight: '700' }}>Tier 1 Ancient</span> sets drop initially, while{' '}
//                 <span className="item_bold" style={{ color: '#ff704d', fontWeight: '700' }}>Tier 2 Ancient</span> sets unlock globally only after the first Grand Reset is made on the server!
//               </p>
//             </div>
//           </HomeContent>
//         </div>
//       );
// }

// export default Home;
