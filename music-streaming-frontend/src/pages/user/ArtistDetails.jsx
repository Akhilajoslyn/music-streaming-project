import { useEffect } from "react";

import {

    useDispatch,

    useSelector,

} from "react-redux";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import {

    FaPlay,

} from "react-icons/fa";

import {

    getArtistByIdThunk,

} from "../../redux/thunks/artistThunk";

import {

    playSong,

    setQueue,

} from "../../redux/slices/playerSlice";

function ArtistDetails() {

    const {

        artistId,

    } = useParams();

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const {

        artist,

        songs,

        albums,

        totalSongs,

        totalAlbums,

        loading,

    } = useSelector(

        (state) => state.artists

    );

    useEffect(() => {

        dispatch(

            getArtistByIdThunk(

                artistId

            )

        );

    }, [

        dispatch,

        artistId,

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

        !artist

    ) {

        return (

            <div
                className="
                    flex
                    justify-center
                    items-center
                    h-screen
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

            {/* Hero */}

            <div
                className="
                    flex
                    gap-8
                    items-end
                    bg-gradient-to-b
                    from-green-700
                    to-zinc-900
                    p-10
                    rounded-3xl
                "
            >

                <img

                    src={artist.image}

                    alt={artist.name}

                    className="
                        w-64
                        h-64
                        rounded-full
                        object-cover
                        shadow-2xl
                    "

                />

                <div>

                    <p
                        className="
                            uppercase
                            text-gray-200
                            tracking-widest
                        "
                    >

                        Artist

                    </p>

                    <h1
                        className="
                            text-6xl
                            font-black
                            text-white
                            mt-3
                        "
                    >

                        {artist.name}

                    </h1>

                    <p
                        className="
                            text-gray-300
                            mt-5
                            max-w-3xl
                        "
                    >

                        {artist.bio}

                    </p>

                    <div
                        className="
                            flex
                            gap-8
                            mt-6
                            text-gray-300
                        "
                    >

                        <span>

                            🎵 {totalSongs} Songs

                        </span>

                        <span>

                            💿 {totalAlbums} Albums

                        </span>

                    </div>

                </div>

            </div>

            {/* Popular Songs */}

            <div className="mt-10">

                <h2
                    className="
                        text-3xl
                        font-bold
                        text-white
                        mb-6
                    "
                >

                    Popular Songs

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
                                                text-gray-400
                                                w-6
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
                                                    text-gray-400
                                                    text-sm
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

                                                song.album?.title

                                            }

                                        </p>

                                        <p
                                            className="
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

                {/* Albums */}

                <div className="mt-14">

                    <h2
                        className="
                            text-3xl
                            font-bold
                            text-white
                            mb-6
                        "
                    >

                        Albums

                    </h2>

                    <div
                        className="
                            grid
                            grid-cols-5
                            gap-6
                        "
                    >
                                            {

                        albums.length > 0 ? (

                            albums.map((album) => (

                                <div

                                    key={album._id}

                                    onClick={() =>

                                        navigate(

                                            `/albums/${album._id}`

                                        )

                                    }

                                    className="
        bg-zinc-900
        rounded-2xl
        overflow-hidden
        hover:bg-zinc-800
        transition
        cursor-pointer
    "

                                >

                                    <img

                                        src={album.coverImage}

                                        alt={album.title}

                                        className="
                                            w-full
                                            h-56
                                            object-cover
                                        "

                                    />

                                    <div className="p-5">

                                        <h3
                                            className="
                                                text-white
                                                font-semibold
                                                text-lg
                                                truncate
                                            "
                                        >

                                            {album.title}

                                        </h3>

                                        <p
                                            className="
                                                text-gray-400
                                                mt-2
                                            "
                                        >

                                            {new Date(

                                                album.releaseDate

                                            ).getFullYear()}

                                        </p>

                                        <p
                                            className="
                                                text-sm
                                                text-gray-500
                                                mt-1
                                            "
                                        >

                                            {album.totalSongs} Songs

                                        </p>

                                    </div>

                                </div>

                            ))

                        ) : (

                            <div
                                className="
                                    col-span-5
                                    py-16
                                    text-center
                                    text-gray-400
                                "
                            >

                                No Albums Found

                            </div>

                        )

                    }

                </div>

            </div>

        </div>

    </div>

    )

}

export default ArtistDetails;