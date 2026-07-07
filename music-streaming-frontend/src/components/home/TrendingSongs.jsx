import { useSelector } from "react-redux";

import SectionTitle from "./SectionTitle";

import SongCard from "./SongCard";

function TrendingSongs() {
  const {
    songs,

    loading,

    error,
  } = useSelector((state) => state.songs);

  if (loading) {
    return <p className="text-white">Loading Songs...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div>
      <SectionTitle title="Trending Songs" subtitle="Discover what's popular" />

      <div
        className="
                    grid
                    grid-cols-2
                    sm:grid-cols-3
                    lg:grid-cols-4
                    xl:grid-cols-5
                    gap-6
                "
      >
        {songs?.map((song) => (
          <SongCard key={song._id} song={song} />
        ))}
      </div>
    </div>
  );
}

export default TrendingSongs;
