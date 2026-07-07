import { FaEdit, FaTrash } from "react-icons/fa";

function AlbumTable({
  albums,

  loading,

  onEdit,

  onDelete,
}) {
  if (loading) {
    return (
      <div className="text-center py-20 text-white">Loading Albums...</div>
    );
  }

  if (!albums.length) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-white">No Albums Found</h2>

        <p className="text-gray-500 mt-2">
          Click "Add Album" to create your first album.
        </p>
      </div>
    );
  }

  return (
    <div
      className="
                overflow-x-auto
                rounded-2xl
                border
                border-zinc-800
            "
    >
      <table className="w-full">
        <thead className="bg-zinc-900">
          <tr>
            <th className="px-6 py-4 text-left text-gray-400">Cover</th>

            <th className="px-6 py-4 text-left text-gray-400">Album</th>

            <th className="px-6 py-4 text-left text-gray-400">Artist</th>

            <th className="px-6 py-4 text-left text-gray-400">Release Date</th>

            <th className="px-6 py-4 text-center text-gray-400">Songs</th>

            <th className="px-6 py-4 text-center text-gray-400">Actions</th>
          </tr>
        </thead>

        <tbody>
          {albums.map((album) => (
            <tr
              key={album._id}
              className="
                                    border-t
                                    border-zinc-800
                                    hover:bg-zinc-900
                                    transition
                                "
            >
              <td className="px-6 py-4">
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className="
                                            w-16
                                            h-16
                                            rounded-xl
                                            object-cover
                                        "
                />
              </td>

              <td className="px-6 py-4">
                <h3 className="text-white font-semibold">{album.title}</h3>

                <p className="text-gray-500 text-sm">
                  {album.description || "No description"}
                </p>
              </td>

              <td className="px-6 py-4 text-white">
                {album.artist?.name || "-"}
              </td>

              <td className="px-6 py-4 text-gray-400">
                {album.releaseDate
                  ? new Date(album.releaseDate).toLocaleDateString()
                  : "-"}
              </td>

              <td className="px-6 py-4 text-center text-white">
                {album.totalSongs}
              </td>

              <td className="px-6 py-4">
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => onEdit(album)}
                    className="
                                                text-blue-400
                                                hover:text-blue-300
                                            "
                  >
                    <FaEdit size={18} />
                  </button>

                  <button
                    onClick={() => onDelete(album._id)}
                    className="
                                                text-red-500
                                                hover:text-red-400
                                            "
                  >
                    <FaTrash size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AlbumTable;
