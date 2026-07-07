import { FaPlay } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function AlbumCard({ album }) {
  const navigate = useNavigate();

  const handleAlbumClick = () => {
    navigate(`/albums/${album._id}`);
  };

  return (
    <div
      onClick={handleAlbumClick}
      className="
                group
                w-[220px]
                h-[330px]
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
          src={album.coverImage}
          alt={album.title}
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

            navigate(`/albums/${album._id}`);
          }}
          className="
                        absolute
                        bottom-4
                        right-4
                        w-12
                        h-12
                        rounded-full
                        bg-green-500
                        text-black
                        flex
                        items-center
                        justify-center
                        shadow-lg
                        opacity-0
                        translate-y-3
                        group-hover:opacity-100
                        group-hover:translate-y-0
                        transition-all
                        duration-300
                        z-10
                    "
        >
          <FaPlay />
        </button>
      </div>

      <div className="mt-4">
        <h3 className="text-white font-semibold truncate">{album.title}</h3>

        <p className="text-gray-400 text-sm truncate mt-1">
          {album.artist?.name}
        </p>
      </div>
    </div>
  );
}

export default AlbumCard;
