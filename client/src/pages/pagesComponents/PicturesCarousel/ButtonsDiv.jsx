
// const ButtonsDiv = ({itemsArr, index, setIndex}) => {
//     return(
//         <div className="buttonsDiv">
//             {itemsArr.map((item) => {
//                 let itemIndex = itemsArr.indexOf(item);
//                 if(itemIndex === index){
//                     return(
//                     <button
//                         className="button--active"
//                         key={itemIndex}
//                         ></button>)
//                 } else {
//                     return(
//                         <button
//                         className="button"
//                         onClick={() => setIndex(itemIndex)}
//                         key={itemIndex}
//                         ></button>
//                     )
//                 }
//             })}
//         </div>
//     );
// }

// export default ButtonsDiv;

const ButtonsDiv = ({ itemsArr = [], index, setIndex }) => {
    if (itemsArr.length <= 1) return null;

    return (
        <div className="buttonsDiv">
            {itemsArr.map((item, itemIndex) => (
                <button
                    type="button"
                    key={itemIndex}
                    className={itemIndex === index ? "button--active" : "button"}
                    onClick={() => setIndex(itemIndex)}
                />
            ))}
        </div>
    );
};

export default ButtonsDiv;