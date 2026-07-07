import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import {

    FaMusic,

    FaUserFriends,

    FaCompactDisc,

    FaTags,

    FaHeart,

    FaList,

    FaHistory,

    FaPlay,

} from "react-icons/fa";

import {

    getDashboardThunk,

} from "../../redux/thunks/dashboardThunk";

function Dashboard() {

    const dispatch = useDispatch();

    const {

        stats,

        loading,

    } = useSelector(

        (state) => state.dashboard

    );

    useEffect(() => {

        dispatch(

            getDashboardThunk()

        );

    }, [dispatch]);

    if (loading) {

        return (

            <div className="text-white text-center py-20">

                Loading Dashboard...

            </div>

        );

    }

    if (!stats) return null;

    const cards = [

        {

            title: "Songs",

            value: stats.totalSongs,

            icon: <FaMusic size={28} />,

            color: "bg-green-500",

        },

        {

            title: "Artists",

            value: stats.totalArtists,

            icon: <FaUserFriends size={28} />,

            color: "bg-blue-500",

        },

        {

            title: "Albums",

            value: stats.totalAlbums,

            icon: <FaCompactDisc size={28} />,

            color: "bg-purple-500",

        },

        {

            title: "Genres",

            value: stats.totalGenres,

            icon: <FaTags size={28} />,

            color: "bg-orange-500",

        },

        {

            title: "Users",

            value: stats.totalUsers,

            icon: <FaUserFriends size={28} />,

            color: "bg-pink-500",

        },

        {

            title: "Playlists",

            value: stats.totalPlaylists,

            icon: <FaList size={28} />,

            color: "bg-cyan-500",

        },

        {

            title: "Favorites",

            value: stats.totalFavorites,

            icon: <FaHeart size={28} />,

            color: "bg-red-500",

        },

        {

            title: "History",

            value: stats.totalHistory,

            icon: <FaHistory size={28} />,

            color: "bg-yellow-500",

        },

        {

            title: "Total Plays",

            value: stats.totalPlays,

            icon: <FaPlay size={28} />,

            color: "bg-emerald-600",

        },

    ];

    return (

        <div className="space-y-10">

            <div>

                <h1 className="text-4xl font-bold text-white">

                    Dashboard

                </h1>

                <p className="text-gray-400 mt-2">

                    Welcome to Music Streaming Admin Panel

                </p>

            </div>

            {/* Dashboard Cards */}

            <div

                className="

                    grid

                    grid-cols-1

                    sm:grid-cols-2

                    lg:grid-cols-3

                    xl:grid-cols-4

                    gap-6

                "

            >

                {

                    cards.map((card) => (

                        <div

                            key={card.title}

                            className="

                                bg-zinc-900

                                border

                                border-zinc-800

                                rounded-2xl

                                p-6

                                flex

                                justify-between

                                items-center

                                hover:border-green-500

                                transition

                            "

                        >

                            <div>

                                <p className="text-gray-400">

                                    {card.title}

                                </p>

                                <h2 className="text-3xl font-bold text-white mt-2">

                                    {card.value}

                                </h2>

                            </div>

                            <div

                                className={`

                                    ${card.color}

                                    w-16

                                    h-16

                                    rounded-full

                                    flex

                                    items-center

                                    justify-center

                                    text-white

                                `}

                            >

                                {card.icon}

                            </div>

                        </div>

                    ))

                }

            </div>

            {/* Recent Songs */}

            <div className="grid lg:grid-cols-2 gap-8">

                <div

                    className="

                        bg-zinc-900

                        border

                        border-zinc-800

                        rounded-2xl

                        p-6

                    "

                >

                    <h2 className="text-2xl font-bold text-white mb-6">

                        Recent Songs

                    </h2>

                    <div className="space-y-4">

                        {

                            stats.recentSongs?.map((song) => (

                                <div

                                    key={song._id}

                                    className="

                                        flex

                                        justify-between

                                        border-b

                                        border-zinc-800

                                        pb-3

                                    "

                                >

                                    <div>

                                        <p className="text-white">

                                            {song.title}

                                        </p>

                                        <p className="text-gray-400 text-sm">

                                            {

                                                song.artist?.name ||

                                                "Unknown Artist"

                                            }

                                        </p>

                                    </div>

                                </div>

                            ))

                        }

                    </div>

                </div>

                {/* Top Played */}

                <div

                    className="

                        bg-zinc-900

                        border

                        border-zinc-800

                        rounded-2xl

                        p-6

                    "

                >

                    <h2 className="text-2xl font-bold text-white mb-6">

                        Top Played Songs

                    </h2>

                    <div className="space-y-4">

                        {

                            stats.topSongs?.map((song) => (

                                <div

                                    key={song._id}

                                    className="

                                        flex

                                        justify-between

                                        border-b

                                        border-zinc-800

                                        pb-3

                                    "

                                >

                                    <div>

                                        <p className="text-white">

                                            {song.title}

                                        </p>

                                        <p className="text-gray-400 text-sm">

                                            {

                                                song.artist?.name ||

                                                "Unknown Artist"

                                            }

                                        </p>

                                    </div>

                                    <span className="text-green-500 font-semibold">

                                        {song.plays} Plays

                                    </span>

                                </div>

                            ))

                        }

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;