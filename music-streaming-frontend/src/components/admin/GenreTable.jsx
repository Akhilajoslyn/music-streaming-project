import { FaEdit, FaTrash } from "react-icons/fa";

function GenreTable({
  genres,

  loading,

  onEdit,

  onDelete,
}) {
  if (loading) {
    return (
      <div className="text-center py-20 text-white">Loading Genres...</div>
    );
  }

  if (!genres.length) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-white">No Genres Found</h2>

        <p className="text-gray-500 mt-2">Click "Add Genre" to create one.</p>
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
            <th className="px-6 py-4 text-left text-gray-400">Genre Name</th>

            <th className="px-6 py-4 text-left text-gray-400">Created</th>

            <th className="px-6 py-4 text-center text-gray-400">Actions</th>
          </tr>
        </thead>

        <tbody>
          {genres.map((genre) => (
            <tr
              key={genre._id}
              className="
                                    border-t
                                    border-zinc-800
                                    hover:bg-zinc-900
                                "
            >
              <td className="px-6 py-4 text-white font-semibold">
                {genre.name}
              </td>

              <td className="px-6 py-4 text-gray-400">
                {new Date(genre.createdAt).toLocaleDateString()}
              </td>

              <td className="px-6 py-4">
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => onEdit(genre)}
                    className="text-blue-400"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => onDelete(genre._id)}
                    className="text-red-500"
                  >
                    <FaTrash />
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

export default GenreTable;
