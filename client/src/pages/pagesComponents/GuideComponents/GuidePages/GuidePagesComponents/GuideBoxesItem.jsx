
const GuideBoxesItem = ({itemName, locations, enchance, options, armors, weapons, shields, helmes, pants, boots, gloves, image, jewels}) => {
    return (
        <div className="dropBoxes_item_div">
            <div className="dropBoxes_image_wrapper">
                <img src={image}/>
            </div>
            <div className="dropBoxes_description_wrapper">
                <h2 className="title">{itemName}</h2>
                <div className="description_location">
                    <p className="locations_p">Locations:<em>{locations}</em></p>
                </div>
                <div className="description_droplist">
                    <h5>🔹All items below enhanced {enchance} Options {options}add</h5>
                    <div className="dropList_class_items"><b>Armors:</b> <span>{armors}</span></div>
                    <div className="dropList_class_items"><b>Weapons:</b> <span>{weapons}</span></div>
                    {shields && <div className="dropList_class_items"><b>Shields:</b> <span>{shields}</span></div>}
                    {jewels && <div className="dropList_jewels_items"><b>💎 {jewels}</b> - <em>Jewel of Bless, Soul, Life, Chaos</em></div>}
                </div>
            </div>
        </div>
    );
}

export default GuideBoxesItem;
