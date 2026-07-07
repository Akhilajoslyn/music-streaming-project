import SectionTitle from "./SectionTitle";
import AlbumCard from "./AlbumCard";
import HorizontalScroll from "../common/HorizontalScroll";

function AlbumSection({
  title,

  subtitle,

  albums = [],
}) {
  return (
    <section className="space-y-6">
      <SectionTitle title={title} subtitle={subtitle} />

      {albums.length === 0 ? (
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
          No Albums Found
        </div>
      ) : (
        <HorizontalScroll>
          {albums.map((album) => (
            <AlbumCard key={album._id} album={album} />
          ))}
        </HorizontalScroll>
      )}
    </section>
  );
}

export default AlbumSection;
