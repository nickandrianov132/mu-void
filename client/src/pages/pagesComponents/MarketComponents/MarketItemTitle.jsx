import { getItemName, getItemTitleColor, isCapeDL } from "../../../utils/muItemsFunctions";

const MarketItemTitle = ({ info, itemInfo }) => {

    return (
         <h4 
            className="market_item_title"
            style={{color: getItemTitleColor(info.cat, info.id, info.level, info.isExc, info.isAncient), background: info.isAncient && "linear-gradient(120deg, rgb(55, 48, 181) 0%, rgb(13, 27, 100) 50%, rgb(33, 25, 175) 100%)"}}
            >{info.isExc && info.cat !== 12 && !isCapeDL(info.cat, info.id)  ? "Exc. " : ""}{info.isAncient ? itemInfo.ancOptions.name : ""} {getItemName(info.cat, info.id, info.level)} {info.level > 0 && info.cat !== 14 && `+${info.level}`}
        </h4>
    );
}

export default MarketItemTitle;
