import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { FaSearch } from "react-icons/fa";

import { globalSearchThunk } from "../../redux/thunks/searchThunk";

import SongCard from "../../components/home/SongCard";

function Search() {

  const dispatch = useDispatch();

  const {

  songs,

  artists,

  albums,

  genres,

  artistSongs,

  albumSongs,

  genreSongs,

  totalResults,

  loading,

} = useSelector((state) => state.search);

  const [query, setQuery] = useState("");


  useEffect(() => {

    if (query.trim() === "") return;

    const timer = setTimeout(() => {

      dispatch(globalSearchThunk(query));

    }, 400);

    return () => clearTimeout(timer);

  }, [query, dispatch]);

  return (

    <div className="space-y-8 pb-24">

      <div>

        <h1 className="text-4xl font-bold text-white">

          Search

        </h1>

        <p className="text-gray-400 mt-2">

          Search songs, artists, albums and genres

        </p>

      </div>

      {/* Search Box */}

      <div className="relative max-w-xl">

        <FaSearch

          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"

        />

        <input

          type="text"

          value={query}

          onChange={(e) =>

            setQuery(e.target.value)

          }

          placeholder="Search..."

          className="

                        w-full

                        bg-zinc-800

                        text-white

                        rounded-full

                        py-3

                        pl-12

                        pr-5

                        outline-none

                        border

                        border-zinc-700

                        focus:border-green-500

                    "

        />

      </div>

      {loading && (

        <p className="text-gray-400">

          Searching...

        </p>

      )}

      {!loading && query && (

        <p className="text-gray-400">

          {totalResults} Results Found

        </p>

      )}

      {/* Songs */}

      {songs.length > 0 && (

        <section>

          <h2 className="text-2xl font-bold text-white mb-5">

            🎵 Songs

          </h2>

          <div className="grid grid-cols-5 gap-6">

    {songs.map((song) => (

        <SongCard

            key={song._id}

            song={song}

            queue={songs}

        />

    ))}

</div>

        </section>

      )}

      {/* Artists */}

      {/* Songs By Artist */}

{artistSongs.length > 0 && (

    <section>

        <h2 className="text-2xl font-bold text-white mb-5">

            🎵 Songs by Artist

        </h2>

        <div className="grid grid-cols-5 gap-6">

            {artistSongs.map((song) => (

                <SongCard

                    key={song._id}

                    song={song}

                    queue={artistSongs}

                />

            ))}

        </div>

    </section>

)}

      {/* Albums */}

      {/* Songs In Album */}

{albumSongs.length > 0 && (

    <section>

        <h2 className="text-2xl font-bold text-white mb-5">

            🎵 Songs in Album

        </h2>

        <div className="grid grid-cols-5 gap-6">

            {albumSongs.map((song) => (

                <SongCard

                    key={song._id}

                    song={song}

                    queue={albumSongs}

                />

            ))}

        </div>

    </section>

)}

      {/* Genres */}

      {/* Songs In Genre */}

{genreSongs.length > 0 && (

    <section>

        <h2 className="text-2xl font-bold text-white mb-5">

            🎵 Songs in Genre

        </h2>

        <div className="grid grid-cols-5 gap-6">

            {genreSongs.map((song) => (

                <SongCard

                    key={song._id}

                    song={song}

                    queue={genreSongs}

                />

            ))}

        </div>

    </section>

)}

      {!loading &&
        query &&
        totalResults === 0 && (

          <div className="text-center py-20">

            <h2 className="text-3xl text-white">

              No Results Found

            </h2>

            <p className="text-gray-500 mt-2">

              Try searching with another keyword.

            </p>

          </div>

        )}

    </div>

  );

}

export default Search;