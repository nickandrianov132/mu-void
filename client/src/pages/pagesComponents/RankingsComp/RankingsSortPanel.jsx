import { useState } from "react";
import SortBtn from "./SortBtn";
import SortBtnAll from "./SortBtnAll";


const RankingsSortPanel = () => {
    const [activeType, setActiveType] = useState('ALL');

    return (
        <div className="rankings_sort_btns_container">

            <SortBtn 
                title="Dark Wizard" 
                sortType="DW" // или твои значения sortType
                isActive={activeType === 'DW'} 
                onSelect={setActiveType} 
            />
            <SortBtn 
                title="Dark Knight" 
                sortType="DK" // или твои значения sortType
                isActive={activeType === 'DK'} 
                onSelect={setActiveType} 
            />
            <SortBtn 
                title="Elf" 
                sortType="FE" // или твои значения sortType
                isActive={activeType === 'FE'} 
                onSelect={setActiveType} 
            />
            <SortBtn 
                title="Summoner" 
                sortType="Summ" //
                isActive={activeType === 'Summ'} 
                onSelect={setActiveType} 
            />
            <SortBtn 
                title="Magic Gladiator" 
                sortType="MG" // или твои значения sortType
                isActive={activeType === 'MG'} 
                onSelect={setActiveType} 
            />
            <SortBtn 
                title="Dark Lord" 
                sortType="DL" // или твои значения sortType
                isActive={activeType === 'DL'} 
                onSelect={setActiveType} 
            />
            <SortBtn 
                title="Rage Fighter" 
                sortType="RF" // или твои значения sortType
                isActive={activeType === 'RF'} 
                onSelect={setActiveType} 
            />
            <SortBtnAll 
                title="ALL"
                sortType="ALL"
                isActive={activeType === 'ALL'} 
                onSelect={setActiveType} 
            />
        </div>
    );
}

export default RankingsSortPanel;
