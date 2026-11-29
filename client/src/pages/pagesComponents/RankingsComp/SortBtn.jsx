// import { useDispatch } from "react-redux";
// import { addCharacters } from "../../../store/slices/characterSlice";
// import { useFetchSortedCharQuery } from "../../../services/charApi";
// import { filterChars } from "../../../utils/functions";

// const SortBtn = ({title, sortType}) => {
//     const {data: sortedChars, isSuccess} = useFetchSortedCharQuery(sortType,{
//         selectFromResult: ({ data, isSuccess, isError, isLoading }) => ({
//             data: data?.filter((e) => filterChars(e.id)),
//             isLoading: isLoading,
//             isSuccess: isSuccess,
//             isError: isError,
//         })
//     })
//     const dispatch = useDispatch()
//     const onClickHandler = () => {
//         if(isSuccess == true) {
//             dispatch(addCharacters(sortedChars))
//         }
//     }
//     // console.log(sortedChars);
//     return (
//         <div className="rankings_sort_btn_div">
//             <button 
//                 className="ranking_sort_btn"
//                 onClick={onClickHandler}
//                 >
//             {title}
//             </button>
//         </div>
//     );
// }

// export default SortBtn;

import { useDispatch } from "react-redux";
import { useFetchSortedCharQuery } from "../../../services/charApi";
import { addCharacters } from "../../../store/slices/characterSlice";
import { filterChars } from "../../../utils/functions";

const SortBtn = ({ title, sortType, isActive, onSelect }) => {
    const { data: sortedChars, isSuccess, isFetching } = useFetchSortedCharQuery(sortType, {
        selectFromResult: ({ data, isSuccess, isFetching }) => ({
            data: data?.filter((e) => filterChars(e.id)),
            isSuccess,
            isFetching,
        })
    });

    const dispatch = useDispatch();

    const onClickHandler = () => {
        if (onSelect) onSelect(sortType); // Подсвечиваем кнопку сразу при клике
        
        if (isSuccess && sortedChars) {
            dispatch(addCharacters(sortedChars));
        }
    };

    return (

            <button
                className={`ranking_sort_btn ${isActive ? 'active' : ''}`}
                onClick={onClickHandler}
                disabled={isFetching}
            >
                {title}
            </button>

    );
};

export default SortBtn;

