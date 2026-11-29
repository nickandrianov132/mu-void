
const GuideBOK = ({itemName, image, armors, weapons, shields, pendants, rings}) => {
    return (
        <div className="dropBoxes_item_div">
                <div className="dropBoxes_image_wrapper">
                    <img src={image}/>
                </div>
            <div className="dropBoxes_description_wrapper">
                <div className="description_droplist">
                    <h2 className="title">{itemName}</h2>
                    <h5>🔹All items below with 1-2 random Exc Options</h5>
                    <div className="dropList_class_items_exc"><b>Armors:</b> <span>{armors}</span> </div>
                    <div className="dropList_class_items_exc"><b>Weapons:</b><span>{weapons}</span> </div>
                    <div className="dropList_class_items_exc"><b>Shields:</b><span>{shields}</span> </div>
                    {pendants.length > 1
                        &&
                        <div className="dropList_class_items_exc"><b>Pendants:</b> {pendants}</div>
                    }
                    {rings.length > 1 
                        &&
                        <div className="dropList_class_items_exc"><b>Rings:</b> {rings}</div>
                    }
                </div>
            </div>
        </div>
    );
}

export default GuideBOK;
