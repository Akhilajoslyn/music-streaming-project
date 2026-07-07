import { useEffect } from "react";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    useParams,
} from "react-router-dom";

import {
    FaPlay,
} from "react-icons/fa";

import {
    getAlbumByIdThunk,
} from "../../redux/thunks/albumThunk";

import {
    playSong,
    setQueue,
} from "../../redux/slices/playerSlice";

function AlbumDetails() {

    const {
        albumId,
    } = useParams();

    const dispatch =
        useDispatch();

    const {

        album,

        songs,

        totalSongs,

        loading,

    } = useSelector(

        (state) => state.albums

    );

    useEffect(() => {

        dispatch(

            getAlbumByIdThunk(

                albumId

            )

        );

    }, [

        dispatch,

        albumId,

    ]);

    const handlePlay = (

        song

    ) => {

        dispatch(

            setQueue(

                songs

            )

        );

        dispatch(

            playSong(

                song

            )

        );

    };

    if (

        loading ||

        !album

    ) {

        return (

            <div
                className="
                    h-screen
                    flex
                    justify-center
                    items-center
                    text-white
                    text-2xl
                "
            >

                Loading...

            </div>

        );

    }

    return (

        <div className="pb-24">

            {/* Album Header */}

            <div
                className="
                    flex
                    gap-8
                    items-end
                    bg-gradient-to-b
                    from-blue-700
                    to-zinc-900
                    rounded-3xl
                    p-10
                "
            >

                <img

                    src={album.coverImage}

                    alt={album.title}

                    className="
                        w-64
                        h-64
                        rounded-2xl
                        object-cover
                        shadow-2xl
                    "

                />

                <div>

                    <p
                        className="
                            uppercase
                            tracking-widest
                            text-gray-300
                        "
                    >

                        Album

                    </p>

                    <h1
                        className="
                            text-6xl
                            font-black
                            text-white
                            mt-2
                        "
                    >

                        {album.title}

                    </h1>

                    <p
                        className="
                            text-gray-300
                            mt-5
                        "
                    >

                        {album.artist?.name}

                    </p>

                    <div
                        className="
                            flex
                            gap-8
                            mt-4
                            text-gray-300
                        "
                    >

                        <span>

                            🎵 {totalSongs} Songs

                        </span>

                        <span>

                            📅 {

                                album.releaseDate

                                    ?

                                    new Date(

                                        album.releaseDate

                                    ).getFullYear()

                                    :

                                    "N/A"

                            }

                        </span>

                    </div>

                </div>

            </div>

            {/* Songs */}

            <div className="mt-10">

                <h2
                    className="
                        text-3xl
                        font-bold
                        text-white
                        mb-6
                    "
                >

                    Album Songs

                </h2>

                                <div
                    className="
                        bg-zinc-900
                        rounded-2xl
                        overflow-hidden
                    "
                >

                    {

                        songs.map(

                            (

                                song,

                                index

                            ) => (

                                <div

                                    key={song._id}

                                    onClick={() =>

                                        handlePlay(song)

                                    }

                                    className="
                                        flex
                                        items-center
                                        justify-between
                                        px-6
                                        py-4
                                        border-b
                                        border-zinc-800
                                        hover:bg-zinc-800
                                        cursor-pointer
                                        transition
                                    "

                                >

                                    {/* Left */}

                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-5
                                        "
                                    >

                                        <span
                                            className="
                                                w-6
                                                text-gray-400
                                            "
                                        >

                                            {index + 1}

                                        </span>

                                        <img

                                            src={song.coverImage}

                                            alt={song.title}

                                            className="
                                                w-14
                                                h-14
                                                rounded-lg
                                                object-cover
                                            "

                                        />

                                        <div>

                                            <h3
                                                className="
                                                    text-white
                                                    font-semibold
                                                "
                                            >

                                                {song.title}

                                            </h3>

                                            <p
                                                className="
                                                    text-sm
                                                    text-gray-400
                                                "
                                            >

                                                {

                                                    song.genre?.name

                                                }

                                            </p>

                                        </div>

                                    </div>

                                    {/* Right */}

                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-10
                                        "
                                    >

                                        <p
                                            className="
                                                hidden
                                                md:block
                                                text-gray-400
                                            "
                                        >

                                            {

                                                Math.floor(

                                                    song.duration / 60

                                                )

                                            }

                                            :

                                            {

                                                String(

                                                    song.duration % 60

                                                ).padStart(

                                                    2,

                                                    "0"

                                                )

                                            }

                                        </p>

                                        <button

                                            onClick={(e) => {

                                                e.stopPropagation();

                                                handlePlay(

                                                    song

                                                );

                                            }}

                                            className="
                                                w-11
                                                h-11
                                                rounded-full
                                                bg-green-500
                                                hover:bg-green-400
                                                text-black
                                                flex
                                                items-center
                                                justify-center
                                                transition
                                            "

                                        >

                                            <FaPlay />

                                        </button>

                                    </div>

                                </div>

                            )

                        )

                    }

                </div>

                                {

                    songs.length === 0 && (

                        <div
                            className="
                                bg-zinc-900
                                rounded-2xl
                                py-20
                                text-center
                            "
                        >

                            <h2
                                className="
                                    text-2xl
                                    text-white
                                    font-semibold
                                "
                            >

                                No Songs Found

                            </h2>

                            <p
                                className="
                                    text-gray-400
                                    mt-3
                                "
                            >

                                This album doesn't have any songs yet.

                            </p>

                        </div>

                    )

                }

            </div>

        </div>

    );

}

export default AlbumDetails;