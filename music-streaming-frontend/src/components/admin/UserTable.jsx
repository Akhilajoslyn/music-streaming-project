import { FaTrash, FaUserShield, FaBan } from "react-icons/fa";

function UserTable({
  users,

  loading,

  onRole,

  onStatus,

  onDelete,
}) {
  if (loading) return <p className="text-white">Loading...</p>;

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800">
      <table className="w-full">
        <thead className="bg-zinc-900">
          <tr>
            <th className="p-4 text-left text-gray-400">Name</th>

            <th className="p-4 text-left text-gray-400">Email</th>

            <th className="p-4 text-left text-gray-400">Role</th>

            <th className="p-4 text-left text-gray-400">Status</th>

            <th className="p-4 text-center text-gray-400">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="border-t border-zinc-800">
              <td className="p-4 text-white">{user.name}</td>

              <td className="p-4 text-gray-400">{user.email}</td>

              <td className="p-4">
                <span
                  className={`

                                            px-3

                                            py-1

                                            rounded-full

                                            text-sm

                                            ${
                                              user.role === "ADMIN"
                                                ? "bg-green-600"
                                                : "bg-blue-600"
                                            }

                                            text-white

                                        `}
                >
                  {user.role}
                </span>
              </td>

              <td className="p-4">
                {user.isBlocked ? (
                  <span className="text-red-500">Blocked</span>
                ) : (
                  <span className="text-green-500">Active</span>
                )}
              </td>

              <td className="p-4">
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => onRole(user)}
                    title="Change Role"
                    className="text-blue-500"
                  >
                    <FaUserShield />
                  </button>

                  <button
                    onClick={() => onStatus(user)}
                    title="Block"
                    className="text-yellow-500"
                  >
                    <FaBan />
                  </button>

                  <button
                    onClick={() => onDelete(user)}
                    title="Delete"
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

export default UserTable;
