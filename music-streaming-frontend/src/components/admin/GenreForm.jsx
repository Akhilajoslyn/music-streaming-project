import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import {
  createGenreThunk,
  updateGenreThunk,
} from "../../redux/thunks/genreThunk";

function GenreForm({
  open,

  onClose,

  editGenre,
}) {
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.genres);

  const [name, setName] = useState("");

  useEffect(() => {
    if (!open) return;

    if (editGenre) {
      setName(editGenre.name);
    } else {
      setName("");
    }
  }, [editGenre, open]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name,
    };

    try {
      if (editGenre) {
        await dispatch(
          updateGenreThunk({
            genreId: editGenre._id,

            data,
          }),
        ).unwrap();

        toast.success("Genre Updated Successfully");
      } else {
        await dispatch(createGenreThunk(data)).unwrap();

        toast.success("Genre Created Successfully");
      }

      onClose();
    } catch (err) {
      toast.error(err);
    }
  };

  if (!open) return null;

  return (
    <div
      className="
                fixed
                inset-0
                bg-black/70
                flex
                justify-center
                items-center
                z-50
                p-4
            "
    >
      <div
        className="
                    bg-zinc-900
                    border
                    border-zinc-800
                    rounded-2xl
                    p-8
                    w-full
                    max-w-md
                "
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white">
            {editGenre ? "Edit Genre" : "Add Genre"}
          </h2>

          <button onClick={onClose} className="text-gray-400 text-2xl">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2">Genre Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="
                                w-full
                                bg-zinc-800
                                text-white
                                rounded-lg
                                px-4
                                py-3
                                outline-none
                                border
                                border-zinc-700
                                focus:border-green-500
                            "
            />
          </div>

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="
                                px-6
                                py-3
                                rounded-lg
                                bg-zinc-700
                                text-white
                            "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                                px-6
                                py-3
                                rounded-lg
                                bg-green-500
                                hover:bg-green-600
                                text-black
                                font-semibold
                            "
            >
              {loading
                ? editGenre
                  ? "Updating..."
                  : "Creating..."
                : editGenre
                  ? "Update Genre"
                  : "Create Genre"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GenreForm;
