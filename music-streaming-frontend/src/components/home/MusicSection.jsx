import SectionTitle from "./SectionTitle";
import SongCard from "./SongCard";
import HorizontalScroll from "../common/HorizontalScroll";

function MusicSection({
  title,

  subtitle,

  songs = [],
}) {
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <SectionTitle title={title} subtitle={subtitle} />
      </div>

      {songs.length === 0 ? (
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
          No Songs Available
        </div>
      ) : (
        <HorizontalScroll>
          {songs.map((song) => (
            <SongCard key={song._id} song={song} />
          ))}
        </HorizontalScroll>
      )}
    </section>
  );
}

export default MusicSection;
