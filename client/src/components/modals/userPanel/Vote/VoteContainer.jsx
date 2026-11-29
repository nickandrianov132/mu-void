import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import Images from "../../../../assets/Images";
import { useFetchAccountInfoQuery } from "../../../../services/userApi";
import { HOME_ROUTE } from "../../../../utils/constants";
import VoteItem from "./VoteItem";

const getVoteSites = (accName) => [
    {
        id: "topg",
        title: "Vote on TOPG!",
        link: `https://topg.org/ru/mu-private-servers/server-675336-${accName}`,
        img: Images.topg_banner,
        coins: "3 WCoins!",
        coinsDesc: "every 6 hours",
    },
    {
        id: "extremetop100",
        title: "Vote on ExtremeTop100!",
        link: `https://www.xtremetop100.com/in.php?site=1132377759&postback=${accName}`,
        img: Images.xtremetop100_banner,
        coins: "5 WCoins!",
        coinsDesc: "every 12 hours",
    },
    {
        id: "top100arena",
        title: "Vote on Top100Arena!",
        link: `https://www.top100arena.com/listing/101647/vote?incentive=${accName}`,
        img: Images.top100arena_banner,
        coins: "10 WCoins!",
        coinsDesc: "every 24 hours",
    },
    {
        id: "arenatop100",
        title: "Vote on ArenaTop100!",
        link: `https://www.arena-top100.com/index.php?a=in&u=nick132&id=${accName}`,
        img: Images.arena_top100_banner,
        coins: "5 WCoins!",
        coinsDesc: "every 12 hours",
    },
    {
        id: "mmotop",
        title: "Vote on MMOTOP",
        link: "https://mu.mmotop.ru/en/servers/38919/votes/new",
        img: Images.mmotop_small,
        coins: "25 WCoins!",
        coinsDesc: "every 24 hours",
    },
    {
        id: "muogg",
        title: "Vote on MUOGG.com",
        link: "https://muogg.com/vote.php?server=mu-void-x250-season-9",
        img: Images.muogg,
        coins: "5 WCoins!",
        coinsDesc: "Use Login! every 12h",
    },
    {
        id: "supremetop100",
        title: "Vote on SupremeTop100",
        link: "https://supremetop100.com/en/vote/in/mu-void-s9-classic-server-x50-open-beta-test",
        img: "https://supremetop100.com/assets/images/SupremeTop100_Vote_11-lrkDtF1.png",
        coinsDesc: "every 24 hours",
    },
    {
        id: "gtop100",
        title: "Vote on GamesTop100",
        link: `https://gtop100.com/mu-online-private-servers/server-105282?vote=1&pingUsername=${accName}`,
        img: Images.votegtop100,
        coinsDesc: "every 24 hours",
    },
    {
        id: "mmohub",
        title: "Vote on MMOHUB",
        link: "https://mmohub.com/site/1131/vote",
        img: Images.mmohub,
        coinsDesc: "every 24 hours",
    },
    {
        id: "mmtop200",
        title: "Vote on MMTop200",
        link: "https://mmtop200.com/vote/4908",
        img: Images.mmtop200,
        coinsDesc: "every 24 hours",
    },
    {
        id: "mmoanons",
        title: "Vote on MMOANONS",
        link: "https://www.mmoanons.com/mu-online/rating/mu-voidcom",
        img: Images.mmoanons,
        coins: "Free no Wcoins",
        coinsDesc: "every 24 hours",
    },
];

const VoteContainer = () => {
    const { data: userInfo, isSuccess } = useFetchAccountInfoQuery();
    const { accessToken } = useSelector((state) => state.user);
    const navigate = useNavigate();

    useEffect(() => {
        if (!accessToken) {
            navigate(HOME_ROUTE);
        }
    }, [accessToken, navigate]);

    const voteSites = isSuccess && userInfo ? getVoteSites(userInfo.accName) : [];

    return (
        <div className="vote_container">
            <div className="vote_header_wrapper">
                <h4 className="vote_h4">
                    👍 Vote for our Server &amp; get <em className="vote_em">WCoins</em>!
                </h4>
            </div>

            {isSuccess && (
                <>
                    <div className="vote_list_wrapper">
                        {voteSites.map((site) => (
                            <VoteItem
                                key={site.id}
                                title={site.title}
                                link={site.link}
                                img={site.img}
                                coins={site.coins}
                                coinsDesc={site.coinsDesc}
                            />
                        ))}
                    </div>

                    <div className="vote_tip_container">
                        <em className="vote_tip_1">
                            * Due to <b>MMOTOP</b> and <b>MMOANONS</b> do not provide postback system, we automatically
                            fetch all vote every <b>20 minutes</b> and add WCoins on your account.
                        </em>
                        <em className="vote_tip_2">
                            * On <b>MMOTOP</b> and <b>MMOANONS</b> — you should indicate your account <b>Login</b> to
                            get WCoins.
                        </em>
                    </div>
                </>
            )}
        </div>
    );
};

export default VoteContainer;
