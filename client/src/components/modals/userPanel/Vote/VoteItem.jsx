const VoteItem = ({ title, link, img, coins, coinsDesc }) => {
    const isFree = !coins || coins.toLowerCase().includes("no wcoins");

    return (
        <a
            className="vote_item_container"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
        >
            <div className="vote_img_wrapper">
                <img className="vote_img" src={img} alt={title} />
            </div>

            <div className="vote_link_wrapper">
                <span className="vote_link">{title} 👉</span>
            </div>

            <div className="vote_coins_wrapper">
                {coins && (
                    <div className="vote_coins_p_wrapper">
                        <p className={`vote_coins_p ${isFree ? "free_vote" : ""}`}>{coins}</p>
                    </div>
                )}
                {coinsDesc && (
                    <div className="vote_coins_desc_wrapper">
                        <em className="vote_coins_desc">{coinsDesc}</em>
                    </div>
                )}
            </div>
        </a>
    );
};

export default VoteItem;

