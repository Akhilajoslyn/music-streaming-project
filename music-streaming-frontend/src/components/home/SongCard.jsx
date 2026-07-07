import { FaHeart, FaPlay } from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import { playSong, setQueue } from "../../redux/slices/playerSlice";

import {
  addFavoriteThunk,
  removeFavoriteThunk,
} from "../../redux/thunks/favoriteThunk";

import { addToHistoryThunk } from "../../redux/thunks/historyThunk";

function SongCard({
  song,

  queue,
}) {
  const dispatch = useDispatch();

  const homeSongs = useSelector((state) => state.songs.songs);

  const { favorites } = useSelector((state) => state.favorites);

  const {
    currentSong,

    currentSongDuration,
  } = useSelector((state) => state.player);

  const playQueue = queue || homeSongs;

  const isFavorite = favorites.some(
    (favorite) => favorite.song?._id === song?._id,
  );

  /*
    ====================================
    Play Song
    ====================================
    */

  const handlePlay = () => {
    if (!song) return;

    dispatch(setQueue(playQueue));

    dispatch(playSong(song));

    dispatch(addToHistoryThunk(song._id));
  };

  /*
    ====================================
    Favorite
    ====================================
    */

  const handleFavorite = async (e) => {
    e.stopPropagation();

    try {
      if (isFavorite) {
        await dispatch(removeFavoriteThunk(song._id)).unwrap();

        toast.success("Removed from Favorites");
      } else {
        await dispatch(addFavoriteThunk(song._id)).unwrap();

        toast.success("Added to Favorites ❤️");
      }
    } catch (error) {
      toast.error(error || "Something went wrong");
    }
  };

  /*
====================================
Format Duration
====================================
*/

  const formatDuration = (seconds = 0) => {
    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  return (
    <div
      onClick={handlePlay}
      className="
                group
                w-[220px]
                flex-shrink-0
                bg-zinc-900
                rounded-2xl
                p-4
                hover:bg-zinc-800
                transition-all
                duration-300
                cursor-pointer
                hover:scale-[1.03]
            "
    >
      <div className="relative">
        <img
          src={
            song?.coverImage ||
            "https://placehold.co/300x300/18181b/ffffff?text=No+Image"
          }
          alt={song?.title || "Song"}
          className="
        w-full
        h-52
        rounded-xl
        object-cover
    "
        />

        <button
          onClick={(e) => {
            e.stopPropagation();

            handlePlay();
          }}
          className="
                        absolute
                        bottom-3
                        right-3
                        w-12
                        h-12
                        rounded-full
                        bg-green-500
                        text-black
                        flex
                        items-center
                        justify-center
                        shadow-xl
                        opacity-0
                        translate-y-4
                        group-hover:opacity-100
                        group-hover:translate-y-0
                        transition-all
                    "
        >
          <FaPlay />
        </button>
      </div>

      <div className="mt-4">
        <h3 className="text-white font-semibold truncate">{song?.title}</h3>

        <p className="text-gray-400 text-sm truncate mt-1">
          {song?.artist?.name || "Unknown Artist"}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-gray-500">
            {currentSong?._id === song?._id
              ? formatDuration(currentSongDuration)
              : formatDuration(song?.duration)}
          </span>

          <FaHeart
            onClick={handleFavorite}
            className={`
                            cursor-pointer
                            transition-colors
                            ${
                              isFavorite
                                ? "text-red-500"
                                : "text-gray-500 hover:text-red-500"
                            }
                        `}
          />
        </div>
      </div>
    </div>
  );
}

export default SongCard;
