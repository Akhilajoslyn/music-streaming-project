import { FaEdit, FaTrash } from "react-icons/fa";

function ArtistTable({
  artists,

  loading,

  onEdit,

  onDelete,
}) {
  if (loading) {
    return (
      <div className="text-center py-20 text-white">Loading Artists...</div>
    );
  }

  if (!artists.length) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-white">No Artists Found</h2>

        <p className="text-gray-500 mt-2">
          Click "Add Artist" to create your first artist.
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
            <th className="px-6 py-4 text-left text-gray-400">Image</th>

            <th className="px-6 py-4 text-left text-gray-400">Artist</th>

            <th className="px-6 py-4 text-left text-gray-400">Created</th>

            <th className="px-6 py-4 text-center text-gray-400">Actions</th>
          </tr>
        </thead>

        <tbody>
          {artists.map((artist) => (
            <tr
              key={artist._id}
              className="
                                    border-t
                                    border-zinc-800
                                    hover:bg-zinc-900
                                    transition
                                "
            >
              <td className="px-6 py-4">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="
                                            w-14
                                            h-14
                                            rounded-full
                                            object-cover
                                        "
                />
              </td>

              <td className="px-6 py-4 text-white font-medium">
                {artist.name}
              </td>

              <td className="px-6 py-4 text-gray-400">
                {new Date(artist.createdAt).toLocaleDateString()}
              </td>

              <td className="px-6 py-4">
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => onEdit(artist)}
                    className="
                                                text-blue-400
                                                hover:text-blue-300
                                            "
                  >
                    <FaEdit size={18} />
                  </button>

                  <button
                    onClick={() => onDelete(artist._id)}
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

export default ArtistTable;
