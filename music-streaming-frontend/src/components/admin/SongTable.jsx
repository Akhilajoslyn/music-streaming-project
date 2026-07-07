import { FaEdit, FaTrash } from "react-icons/fa";

function SongTable({
  songs = [],

  loading,

  onEdit,

  onDelete,
}) {
  if (loading) {
    return <div className="text-white text-center py-20">Loading Songs...</div>;
  }

  return (
    <div
      className="
                bg-zinc-900
                rounded-2xl
                overflow-hidden
                border
                border-zinc-800
            "
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-zinc-800">
            <tr>
              <th className="px-6 py-4 text-left text-gray-300">Cover</th>

              <th className="px-6 py-4 text-left text-gray-300">Title</th>

              <th className="px-6 py-4 text-left text-gray-300">Artist</th>

              <th className="px-6 py-4 text-left text-gray-300">Album</th>

              <th className="px-6 py-4 text-left text-gray-300">Genre</th>

              <th className="px-6 py-4 text-center text-gray-300">Duration</th>

              <th className="px-6 py-4 text-center text-gray-300">Plays</th>

              <th className="px-6 py-4 text-center text-gray-300">Actions</th>
            </tr>
          </thead>

          <tbody>
            {songs.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-10 text-gray-400">
                  No Songs Found
                </td>
              </tr>
            ) : (
              songs.map((song) => (
                <tr
                  key={song._id}
                  className="border-t border-zinc-800 hover:bg-zinc-800 transition"
                >
                  <td className="px-6 py-4">
                    <img
                      src={song.coverImage}
                      alt={song.title}
                      className="

                                                    w-16

                                                    h-16

                                                    rounded-lg

                                                    object-cover

                                                "
                    />
                  </td>

                  <td className="px-6 py-4 text-white font-medium">
                    {song.title}
                  </td>

                  <td className="px-6 py-4 text-gray-300">
                    {song.artist?.name}
                  </td>

                  <td className="px-6 py-4 text-gray-300">
                    {song.album?.title}
                  </td>

                  <td className="px-6 py-4 text-gray-300">
                    {song.genre?.name}
                  </td>

                  <td className="px-6 py-4 text-center text-gray-300">
                    {Math.floor(song.duration / 60)}:
                    {(song.duration % 60)

                      .toString()

                      .padStart(2, "0")}
                  </td>

                  <td className="px-6 py-4 text-center text-gray-300">
                    {song.plays}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-4">
                      <button
                        onClick={() => onEdit(song)}
                        className="

                                                        w-10

                                                        h-10

                                                        rounded-full

                                                        bg-blue-500

                                                        hover:bg-blue-600

                                                        text-white

                                                        flex

                                                        items-center

                                                        justify-center

                                                    "
                      >
                        <FaEdit />
                      </button>

                      <button
                        onClick={() => onDelete(song._id)}
                        className="

                                                        w-10

                                                        h-10

                                                        rounded-full

                                                        bg-red-500

                                                        hover:bg-red-600

                                                        text-white

                                                        flex

                                                        items-center

                                                        justify-center

                                                    "
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SongTable;
