import { useDispatch } from "react-redux";
import { addCharacters } from "../../../store/slices/characterSlice";
import { useFetchAllCharQuery } from "../../../services/charApi";
import { filterChars } from "../../../utils/functions";

const SortBtnAll = ({title, sortType, isActive, onSelect}) => {
    const {data: chars, isSuccess} = useFetchAllCharQuery(undefined,{
        selectFromResult: ({ data, isSuccess, isError, isLoading }) => ({
            data: data?.filter((e) => filterChars(e.id)),
            isLoading: isLoading,
            isSuccess: isSuccess,
            isError: isError,
        })
    })
    const dispatch = useDispatch()

    const onClickHandler = () => {
        if (onSelect) onSelect(sortType); // Подсвечиваем кнопку сразу при клике
        if(isSuccess == true) {
            dispatch(addCharacters(chars))
        }
    }

    return (
        <button 
            className={`ranking_sort_btn ${isActive ? 'active' : ''}`}
            onClick={onClickHandler}
        >
        {title}
        </button>
    );
}

export default SortBtnAll;
