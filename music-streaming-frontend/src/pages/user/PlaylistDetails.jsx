import {
    useEffect,
    useState,
} from "react";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    useParams,
} from "react-router-dom";

import toast from "react-hot-toast";

import SongCard from "../../components/home/SongCard";

import {

    getPlaylistThunk,

    getPlaylistSongsThunk,

    removeSongThunk,

} from "../../redux/thunks/playlistThunk";


import AddSongModal from "../../components/playlist/AddSongModal";

function PlaylistDetails() {

    const dispatch = useDispatch();

    const [open, setOpen] = useState(false);

    const {

        playlistId,

    } = useParams();

    const {

        currentPlaylist,

        playlistSongs,

        loading,

    } = useSelector(

        (state) => state.playlists

    );

    useEffect(() => {

        dispatch(

            getPlaylistThunk(

                playlistId

            )

        );

        dispatch(

            getPlaylistSongsThunk(

                playlistId

            )

        );

    }, [

        dispatch,

        playlistId,

    ]);

    const handleRemove = async (

        songId

    ) => {

        try {

            await dispatch(

                removeSongThunk({

                    playlistId,

                    songId,

                })

            ).unwrap();

            toast.success(

                "Song Removed"

            );

        }

        catch (err) {

            toast.error(err);

        }

    };

    if (loading) {

        return (

            <div className="text-white">

                Loading...

            </div>

        );

    }

    if (!currentPlaylist) {

        return (

            <div className="text-white">

                Playlist Not Found

            </div>

        );

    }

    return (


        

        <div className="space-y-8 pb-24">

            <div className="flex gap-8">

                <div
                    className="
                        w-60
                        h-60
                        bg-zinc-800
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        text-7xl
                    "
                >

                    🎵

                </div>

                <div
                    className="
                        flex
                        flex-col
                        justify-end
                    "
                >

                    <p className="text-gray-400">

                        Playlist

                    </p>

                    <h1
                        className="
                            text-5xl
                            font-bold
                            text-white
                        "
                    >

                        {currentPlaylist.name}

                    </h1>

                    <p
                        className="
                            text-gray-400
                            mt-3
                        "
                    >

                        {

                            currentPlaylist.description ||

                            "No Description"

                        }

                    </p>

                    <p
                        className="
                            text-gray-500
                            mt-4
                        "
                    >

                        {

                            playlistSongs.length

                        } Songs

                    </p>

                </div>

            </div>


            {/* ADD THIS BUTTON HERE */}

        <div className="flex justify-end">

            <button

                onClick={() =>

                    setOpen(true)

                }

                className="
                    bg-green-500
                    hover:bg-green-600
                    text-black
                    px-6
                    py-3
                    rounded-xl
                "

            >

                + Add Songs

            </button>

        </div>

            {

                playlistSongs.length === 0 ?

                (

                    <div
                        className="
                            h-56
                            rounded-2xl
                            bg-zinc-900
                            flex
                            items-center
                            justify-center
                            text-gray-400
                        "
                    >

                        No Songs

                    </div>

                )

                :

                (

                    <div
                        className="
                            grid
                            grid-cols-5
                            gap-6
                        "
                    >

                        {

                            playlistSongs.map(

                                (song) => (

                                    <div
                                        key={song._id}
                                        className="relative"
                                    >

                                        <SongCard

                                            song={song}

                                            queue={playlistSongs}

                                        />

                                        <button

                                            onClick={() =>

                                                handleRemove(

                                                    song._id

                                                )

                                            }

                                            className="
                                                absolute
                                                top-2
                                                right-2
                                                bg-red-500
                                                hover:bg-red-600
                                                text-white
                                                px-3
                                                py-1
                                                rounded-lg
                                                text-xs
                                            "

                                        >

                                            Remove

                                        </button>

                                    </div>

                                )

                            )

                        }

                    </div>

                )

            }

            {/* Modal */}

        <AddSongModal

            open={open}

            onClose={() =>

                setOpen(false)

            }

            playlistId={playlistId}

        />

        </div>

    );

}

export default PlaylistDetails;