import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
    FaMusic,
    FaPlus,
    FaFolderOpen,
    FaTrash,
} from "react-icons/fa";

import {
    getPlaylistsThunk,
    createPlaylistThunk,
    deletePlaylistThunk,
} from "../../redux/thunks/playlistThunk";

function Playlist() {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const {
        playlists,
        loading,
    } = useSelector(
        (state) => state.playlists
    );

    const [name, setName] = useState("");

    useEffect(() => {

        dispatch(
            getPlaylistsThunk({
                page: 1,
                limit: 50,
            })
        );

    }, [dispatch]);

    const handleCreate = async () => {

        if (!name.trim()) {

            return toast.error(
                "Playlist name is required"
            );

        }

        try {

            await dispatch(
                createPlaylistThunk({
                    name,
                    description: "",
                    isPublic: true,
                })
            ).unwrap();

            toast.success(
                "Playlist Created"
            );

            setName("");

        }

        catch (err) {

            toast.error(err);

        }

    };

    const handleDelete = async (
        playlistId
    ) => {

        try {

            await dispatch(
                deletePlaylistThunk(
                    playlistId
                )
            ).unwrap();

            toast.success(
                "Playlist Deleted"
            );

        }

        catch (err) {

            toast.error(err);

        }

    };

    const totalSongs = playlists.reduce(

        (total, playlist) =>

            total + (playlist.songs?.length || 0),

        0

    );

    return (

        <div className="space-y-8 pb-24">

            {/* Hero */}

            <div
                className="
rounded-3xl
bg-gradient-to-r
from-emerald-900
via-emerald-800
to-zinc-900
p-10
shadow-xl
border
border-zinc-700
"
            >

                <h1 className="text-5xl font-bold text-white">

                    Your Playlists

                </h1>

                <p className="text-green-100 mt-3 text-lg">

                    Create, organize and enjoy your favourite music.

                </p>

            </div>

            {/* Stats */}

            <div
                className="
                    grid
                    grid-cols-1
                    md:grid-cols-3
                    gap-6
                "
            >

                <div
                    className="
                        bg-zinc-900
                        border
                        border-zinc-800
                        rounded-2xl
                        p-6
                    "
                >

                    <FaMusic
                        className="
                            text-3xl
                            text-green-500
                            mb-4
                        "
                    />

                    <p className="text-gray-400">

                        Total Playlists

                    </p>

                    <h2 className="text-4xl font-bold text-white mt-2">

                        {playlists.length}

                    </h2>

                </div>

                <div
                    className="
                        bg-zinc-900
                        border
                        border-zinc-800
                        rounded-2xl
                        p-6
                    "
                >

                    <FaFolderOpen
                        className="
                            text-3xl
                            text-green-500
                            mb-4
                        "
                    />

                    <p className="text-gray-400">

                        Total Songs

                    </p>

                    <h2 className="text-4xl font-bold text-white mt-2">

                        {totalSongs}

                    </h2>

                </div>

                <div
                    className="
                        bg-zinc-900
                        border
                        border-zinc-800
                        rounded-2xl
                        p-6
                    "
                >

                    <FaPlus
                        className="
                            text-3xl
                            text-green-500
                            mb-4
                        "
                    />

                    <p className="text-gray-400">

                        Music Collection

                    </p>

                    <h2 className="text-2xl font-bold text-green-500 mt-2">

                        Musicify

                    </h2>

                </div>

            </div>

            {/* Create Playlist */}

            <div
                className="
                    bg-zinc-900
                    border
                    border-zinc-800
                    rounded-2xl
                    p-6
                "
            >

                <h2 className="text-xl font-semibold text-white mb-5">

                    Create New Playlist

                </h2>

                <div className="flex gap-4">

                    <input

                        value={name}

                        onChange={(e) =>
                            setName(
                                e.target.value
                            )
                        }

                        placeholder="Enter playlist name..."

                        className="
                            flex-1
                            bg-zinc-800
                            border
                            border-zinc-700
                            rounded-xl
                            px-5
                            py-4
                            text-white
                            outline-none
                            focus:border-emerald-500
                        "

                    />

                    <button

                        onClick={handleCreate}

                        className="
                            bg-emerald-600
                            hover:bg-emerald-500
                            text-black
                            px-8
                            rounded-xl
                            font-semibold
                            transition
                        "

                    >

                        Create

                    </button>

                </div>

            </div>

            {/* Playlist Cards */}

            {

                loading ?

                (

                    <p className="text-gray-400">

                        Loading...

                    </p>

                )

                :

                playlists.length === 0 ?

                (

                    <div
                        className="
                            h-80
                            rounded-3xl
                            bg-zinc-900
                            flex
                            flex-col
                            justify-center
                            items-center
                        "
                    >

                        <FaMusic
                            className="
                                text-6xl
                                text-green-500
                            "
                        />

                        <h2
                            className="
                                text-3xl
                                text-white
                                mt-6
                            "
                        >

                            No Playlists Yet

                        </h2>

                        <p className="text-gray-400 mt-2">

                            Create your first playlist.

                        </p>

                    </div>

                )

                :

                (

                    <div
                        className="
                            grid
                            grid-cols-1
                            md:grid-cols-2
                            lg:grid-cols-3
                            xl:grid-cols-4
                            gap-7
                        "
                    >

                        {

                            playlists.map((playlist) => (

                                <div

                                    key={playlist._id}

                                    className="
                                        bg-zinc-900
                                        rounded-3xl
                                        overflow-hidden
                                        border
                                        border-zinc-800
                                        hover:border-green-500
                                        hover:-translate-y-2
                                        transition-all
                                        duration-300
                                        shadow-xl
                                    "

                                >

                                    <div
                                        className="
h-56
bg-gradient-to-br
from-emerald-900
via-emerald-800
to-zinc-800
flex
items-center
justify-center
"
                                    >

                                        <FaMusic className="text-8xl text-white" />

                                    </div>

                                    <div className="p-6">

                                        <h2
                                            className="
                                                text-2xl
                                                font-bold
                                                text-white
                                                truncate
                                            "
                                        >

                                            {playlist.name}

                                        </h2>

                                        <p
                                            className="
                                                text-gray-400
                                                mt-2
                                            "
                                        >

                                            {playlist.songs?.length || 0} Songs

                                        </p>

                                        <div
                                            className="
                                                flex
                                                gap-3
                                                mt-6
                                            "
                                        >

                                            <button

                                                onClick={() =>

                                                    navigate(

                                                        `/playlist/${playlist._id}`

                                                    )

                                                }

                                                className="
                                                    flex-1
                                                    bg-emerald-600
                                                    hover:bg-emerald-500
                                                    text-black
                                                    rounded-xl
                                                    py-3
                                                    font-semibold
                                                    transition
                                                "

                                            >

                                                Open

                                            </button>

                                            <button

                                                onClick={() =>

                                                    handleDelete(

                                                        playlist._id

                                                    )

                                                }

                                                className="
                                                    flex-1
                                                    bg-red-600
                                                    hover:bg-red-500
                                                    text-white
                                                    rounded-xl
                                                    py-3
                                                    font-semibold
                                                    transition
                                                "

                                            >

                                                Delete

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))

                        }

                    </div>

                )

            }

        </div>

    );

}

export default Playlist;