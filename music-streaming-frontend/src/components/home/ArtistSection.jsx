import SectionTitle from "./SectionTitle";
import ArtistCard from "./ArtistCard";
import HorizontalScroll from "../common/HorizontalScroll";

function ArtistSection({
  title,

  subtitle,

  artists = [],
}) {
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <SectionTitle title={title} subtitle={subtitle} />
      </div>

      <HorizontalScroll>
        {artists.map((artist) => (
          <ArtistCard key={artist._id} artist={artist} />
        ))}
      </HorizontalScroll>
    </section>
  );
}

export default ArtistSection;
