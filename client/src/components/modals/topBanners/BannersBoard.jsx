import Images from "../../../assets/Images";

const TOP_BANNERS = [
    {
        id: "gtop100",
        href: "https://gtop100.com/mu-online-private-servers/server-105282?vote=1",
        img: Images.votegtop100,
        alt: "Mu-Void Online Private Server",
    },
    {
        id: "mmoanons",
        href: "https://www.mmoanons.com/mu-online/rating/mu-voidcom",
        img: Images.mmoanons_2,
        alt: "Private Mu Online Server Rankings",
    },
    {
        id: "extremetop100",
        href: "https://www.xtremetop100.com/in.php?site=1132377759",
        img: Images.xtremetop100_banner,
        alt: "Extreme Top 100",
    },
    {
        id: "top100arena",
        href: "https://www.top100arena.com/listing/101647/vote",
        img: Images.top100arena_banner,
        alt: "Vote Top100Arena",
    },
    {
        id: "topg",
        href: "https://topg.org/ru/mu-private-servers/server-675336#vote",
        img: Images.topg_banner,
        alt: "Vote on TopG",
    },
    {
        id: "mmotop",
        href: "https://mu.mmotop.ru/en/servers/38919/votes/new",
        img: Images.mmotop_banner,
        alt: "Рейтинг серверов mmotop",
    },
];

const BannersBoard = () => {
    return (
        <div className="banners_board">
            {TOP_BANNERS.map((banner) => (
                <div key={banner.id} className="banner_slot">
                    <a
                        href={banner.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={banner.alt}
                    >
                        <img src={banner.img} alt={banner.alt} />
                    </a>
                </div>
            ))}
        </div>
    );
};

export default BannersBoard;
