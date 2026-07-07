import { useEffect, useRef } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  FaBackward,
  FaPlay,
  FaPause,
  FaForward,
  FaRandom,
  FaRedo,
  FaVolumeUp,
  FaHeart,
} from "react-icons/fa";

import {
  togglePlayPause,
  setCurrentTime,
  setDuration,
  nextSong,
  previousSong,
  setVolume,
  toggleShuffle,
  toggleRepeat,
} from "../../redux/slices/playerSlice";

function Player() {
  const dispatch = useDispatch();

  const audioRef = useRef(null);

  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    shuffle,
    repeatMode,
  } = useSelector((state) => state.player);

  /*
    ====================================
    Load New Song
    ====================================
    */

  useEffect(() => {
    if (!currentSong || !audioRef.current) return;

    const audio = audioRef.current;

    audio.pause();

    audio.src = currentSong.audioUrl;

    audio.load();
  }, [currentSong]);

  /*
    ====================================
    Play / Pause
    ====================================
    */

  useEffect(() => {
    if (!audioRef.current || !currentSong) return;

    const audio = audioRef.current;

    if (isPlaying) {
      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          if (err.name !== "AbortError") {
            console.error(err);
          }
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong]);

  /*
    ====================================
    Audio Events
    ====================================
    */

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateTime = () => {
      dispatch(setCurrentTime(audio.currentTime));
    };

    const loaded = () => {
      dispatch(setDuration(audio.duration));
    };

    const canPlay = () => {
      if (!isPlaying) return;

      audio.play().catch((err) => {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      });
    };

    audio.addEventListener("timeupdate", updateTime);

    audio.addEventListener("loadedmetadata", loaded);

    audio.addEventListener("canplay", canPlay);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);

      audio.removeEventListener("loadedmetadata", loaded);

      audio.removeEventListener("canplay", canPlay);
    };
  }, [dispatch, isPlaying]);

  /*
    ====================================
    Volume
    ====================================
    */

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.volume = volume;
  }, [volume]);

  return (
    <footer
      className="
                fixed
                bottom-0
                left-0
                lg:left-72
                right-0
                h-24
                bg-zinc-900
                border-t
                border-zinc-800
                flex
                items-center
                px-6
                z-30
            "
    >
      {/* Left */}

      <div
        className="
                    hidden
                    lg:flex
                    items-center
                    gap-4
                    w-72
                    min-w-72
                    pr-4
                "
      >
        <div
          className="
                        w-14
                        h-14
                        rounded-lg
                        bg-zinc-700
                        flex
                        items-center
                        justify-center
                        text-gray-400
                        text-xs
                    "
        >
          {currentSong ? (
            <img
              src={currentSong.coverImage}
              alt={currentSong.title}
              className="
                                        w-full
                                        h-full
                                        rounded-lg
                                        object-cover
                                    "
            />
          ) : (
            "🎵"
          )}
        </div>

        <div className="min-w-0">
          <h3 className="text-white font-semibold truncate">
            {currentSong?.title || "No Song Playing"}
          </h3>

          <p className="text-gray-400 text-sm truncate">
            {currentSong?.artist?.name || "Select a song to start listening"}
          </p>
        </div>

        <FaHeart
          className="
                        text-gray-400
                        hover:text-red-500
                        cursor-pointer
                    "
        />
      </div>

      {/* Center */}

      <div className="flex flex-col items-center flex-1">
        <div className="flex items-center gap-6 text-white">
          <FaRandom
            onClick={() => dispatch(toggleShuffle())}
            className={`cursor-pointer transition ${
              shuffle ? "text-green-500" : "hover:text-green-500"
            }`}
          />

          <FaBackward
            onClick={() => currentSong && dispatch(previousSong())}
            className={`transition ${
              currentSong
                ? "cursor-pointer hover:text-green-500"
                : "text-gray-600 cursor-not-allowed"
            }`}
          />

          <button
            disabled={!currentSong}
            onClick={() => dispatch(togglePlayPause())}
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              currentSong ? "bg-white text-black" : "bg-zinc-700 text-zinc-500"
            }`}
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          <FaForward
            onClick={() => currentSong && dispatch(nextSong())}
            className={`transition ${
              currentSong
                ? "cursor-pointer hover:text-green-500"
                : "text-gray-600 cursor-not-allowed"
            }`}
          />

          <FaRedo
            onClick={() => dispatch(toggleRepeat())}
            className={`cursor-pointer ${
              repeatMode !== "off" ? "text-green-500" : "hover:text-green-500"
            }`}
          />
        </div>

        <div className="hidden md:flex items-center gap-3 w-full mt-2">
          <span className="text-xs text-gray-400">
            {Math.floor(currentTime / 60)}:
            {Math.floor(currentTime % 60)
              .toString()
              .padStart(2, "0")}
          </span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            disabled={!currentSong}
            onChange={(e) => {
              const time = Number(e.target.value);

              audioRef.current.currentTime = time;

              dispatch(setCurrentTime(time));
            }}
            className="flex-1 accent-green-500"
          />

          <span className="text-xs text-gray-400">
            {Math.floor(duration / 60)}:
            {Math.floor(duration % 60)
              .toString()
              .padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Right */}

      <div className="hidden lg:flex items-center gap-3 w-1/4 justify-end">
        <FaVolumeUp
          className="
        text-green-500
        hover:text-green-400
        cursor-pointer
    "
        />

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          disabled={!currentSong}
          onChange={(e) => dispatch(setVolume(Number(e.target.value)))}
          className="accent-green-500 w-28"
        />
      </div>

      <audio
        ref={audioRef}
        onEnded={() => {
          if (!audioRef.current) return;

          if (repeatMode === "one") {
            audioRef.current.currentTime = 0;

            audioRef.current.play().catch(() => {});

            return;
          }

          dispatch(nextSong());
        }}
      />
    </footer>
  );
}

export default Player;
