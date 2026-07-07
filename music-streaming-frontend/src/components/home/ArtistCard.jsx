import { FaPlay } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function ArtistCard({ artist }) {
  const navigate = useNavigate();

  const handleArtistClick = () => {
    navigate(`/artists/${artist._id}`);
  };

  return (
    <div
      onClick={handleArtistClick}
      className="
                group
                w-[190px]
                flex-shrink-0
                bg-zinc-900
                rounded-2xl
                p-4
                hover:bg-zinc-800
                transition-all
                duration-300
                cursor-pointer
            "
    >
      <div className="relative">
        <img
          src={artist.image}
          alt={artist.name}
          className="
                        w-44
                        h-44
                        mx-auto
                        rounded-full
                        object-cover
                    "
        />

        <button
          onClick={(e) => {
            e.stopPropagation();

            navigate(`/artists/${artist._id}`);
          }}
          className="
                        absolute
                        bottom-3
                        right-5
                        w-12
                        h-12
                        rounded-full
                        bg-green-500
                        text-black
                        flex
                        items-center
                        justify-center
                        opacity-0
                        translate-y-3
                        group-hover:opacity-100
                        group-hover:translate-y-0
                        transition-all
                    "
        >
          <FaPlay />
        </button>
      </div>

      <div className="mt-5 text-center">
        <h3 className="text-white font-semibold truncate">{artist.name}</h3>

        <p className="text-gray-400 text-sm">Artist</p>
      </div>
    </div>
  );
}

export default ArtistCard;
