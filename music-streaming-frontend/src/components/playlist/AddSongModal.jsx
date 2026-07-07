import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import { getSongsThunk, searchSongsThunk } from "../../redux/thunks/songThunk";

import {
  addSongThunk,
  getPlaylistSongsThunk,
} from "../../redux/thunks/playlistThunk";

function AddSongModal({
  open,

  onClose,

  playlistId,
}) {
  const dispatch = useDispatch();

  const [query, setQuery] = useState("");

  const { songs } = useSelector((state) => state.songs);

  const { playlistSongs } = useSelector((state) => state.playlists);

  /*
    ====================================
    Load Songs / Search Songs
    ====================================
    */

  useEffect(() => {
    if (!open) return;

    if (query.trim()) {
      dispatch(searchSongsThunk(query));
    } else {
      dispatch(
        getSongsThunk({
          page: 1,

          limit: 100,
        }),
      );
    }
  }, [open, query, dispatch]);

  /*
    ====================================
    Add Song
    ====================================
    */

  const handleAdd = async (songId) => {
    try {
      await dispatch(
        addSongThunk({
          playlistId,

          songId,
        }),
      ).unwrap();

      await dispatch(getPlaylistSongsThunk(playlistId));

      toast.success("Song Added Successfully");

      setQuery("");
    } catch (err) {
      toast.error(err || "Unable to Add Song");
    }
  };

  if (!open) return null;

  return (
    <div
      className="
                fixed
                inset-0
                bg-black/70
                flex
                justify-center
                items-center
                z-50
            "
    >
      <div
        className="
                    bg-zinc-900
                    rounded-2xl
                    w-[750px]
                    max-h-[85vh]
                    overflow-y-auto
                    p-6
                "
      >
        {/* Header */}

        <div
          className="
                        flex
                        justify-between
                        items-center
                        mb-5
                    "
        >
          <h2
            className="
                            text-2xl
                            font-bold
                            text-white
                        "
          >
            Add Songs
          </h2>

          <button
            onClick={() => {
              setQuery("");

              onClose();
            }}
            className="
                            text-gray-400
                            hover:text-white
                        "
          >
            ✕
          </button>
        </div>

        {/* Search */}

        <input
          type="text"
          placeholder="Search songs, artists or albums..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="
                        w-full
                        bg-zinc-800
                        border
                        border-zinc-700
                        rounded-xl
                        px-5
                        py-3
                        text-white
                        outline-none
                        focus:border-green-500
                        mb-6
                    "
        />

        {/* Songs */}

        <div className="space-y-3">
          {songs.length === 0 && (
            <div className="text-center text-gray-400 py-8">No Songs Found</div>
          )}

          {songs.map((song) => {
            const alreadyAdded = playlistSongs.some(
              (playlistSong) => playlistSong._id === song._id,
            );

            return (
              <div
                key={song._id}
                className="
                                        flex
                                        items-center
                                        justify-between
                                        bg-zinc-800
                                        rounded-xl
                                        p-3
                                    "
              >
                <div
                  className="
                                            flex
                                            items-center
                                            gap-4
                                        "
                >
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
                    <h3 className="text-white">{song.title}</h3>

                    <p className="text-gray-400 text-sm">{song.artist?.name}</p>

                    <p className="text-gray-500 text-xs">
                      {song.album?.title || "Single"}
                    </p>
                  </div>
                </div>

                {alreadyAdded ? (
                  <button
                    disabled
                    className="
                                                    bg-zinc-700
                                                    text-gray-400
                                                    px-5
                                                    py-2
                                                    rounded-lg
                                                    cursor-not-allowed
                                                "
                  >
                    ✓ Already Added
                  </button>
                ) : (
                  <button
                    onClick={() => handleAdd(song._id)}
                    className="
                                                    bg-green-500
                                                    hover:bg-green-400
                                                    text-black
                                                    font-semibold
                                                    px-5
                                                    py-2
                                                    rounded-lg
                                                "
                  >
                    Add
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AddSongModal;
