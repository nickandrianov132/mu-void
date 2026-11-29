
// const GoldenMobsContetn = ({img1, img2, title, desc1, desc2, drop1, qtty1, gp}) => {
//     return (
//         <div className="golden_mobs_item_container">
//             <div className="golden_mobs_image_wrapper">
//                 <img src={img1}/>
//                 {img2 && <img src={img2}/>}
//             </div>
//             <div className="golden_mobs_desc_wrapper">
//                 <h5 className="golden_desc_title">{title}</h5>
//                 <p className="golden_info_p">
//                     <em>Location: </em>
//                     {desc1}
//                 </p>
//                 <p className="golden_info_p">
//                     <em>Quantity: </em>
//                     {desc2}
//                 </p>
//                 <p className="golden_info_p">
//                     <em>Drop Item: </em>
//                     {drop1}
//                 </p>
//                 <p className="golden_info_p">
//                     <em>Drop Quantity: </em>
//                     {qtty1}
//                 </p>
//                 {gp && 
//                     <p className="gp_p">GoblinPoints: <em className="gp_em">{gp}</em></p>
//                 }
//             </div>  
//         </div>
//     );
// }

// export default GoldenMobsContetn;
const GoldenMobsContetn = ({ title, img1, desc1, desc2, drop1, qtty1, gp }) => {
    return (
        <div className="golden_mob_card">
            <div className="golden_mob_img_wrapper">
                <img src={img1} alt={title} className="golden_mob_img" />
            </div>

            <div className="golden_mob_body">
                <div className="golden_mob_header">
                    <h4 className="golden_mob_title">{title}</h4>
                    {gp && <span className="golden_gp_badge">+{gp} GP</span>}
                </div>

                <div className="golden_mob_details">
                    <div className="golden_detail_row">
                        <span className="detail_label">Location:</span>
                        <span className="detail_value location_val">{desc1}</span>
                    </div>
                    <div className="golden_detail_row">
                        <span className="detail_label">Spawn:</span>
                        <span className="detail_value">{desc2}</span>
                    </div>
                    <div className="golden_detail_row drop_row">
                        <span className="detail_label">Drop:</span>
                        <span className="detail_drop_badge">
                            {drop1} <b>×{qtty1}</b>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GoldenMobsContetn;
