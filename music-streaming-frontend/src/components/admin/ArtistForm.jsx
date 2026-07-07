import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import {
  createArtistThunk,
  updateArtistThunk,
} from "../../redux/thunks/artistThunk";

function ArtistForm({
  open,

  onClose,

  editArtist = null,
}) {
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.artists);

  const [name, setName] = useState("");

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!open) return;

    if (editArtist) {
      setName(editArtist.name);

      setPreview(editArtist.image);

      setImage(null);
    } else {
      setName("");

      setImage(null);

      setPreview("");
    }
  }, [editArtist, open]);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", name);

    if (image) {
      formData.append("image", image);
    }

    try {
      if (editArtist) {
        await dispatch(
          updateArtistThunk({
            artistId: editArtist._id,

            formData,
          }),
        ).unwrap();

        toast.success("Artist Updated Successfully");
      } else {
        await dispatch(createArtistThunk(formData)).unwrap();

        toast.success("Artist Created Successfully");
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
                items-center
                justify-center
                z-50
                p-4
            "
    >
      <div
        className="
                    bg-zinc-900
                    rounded-2xl
                    w-full
                    max-w-lg
                    p-8
                    border
                    border-zinc-800
                "
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white">
            {editArtist ? "Edit Artist" : "Add Artist"}
          </h2>

          <button onClick={onClose} className="text-gray-400 text-2xl">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2">Artist Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="
                                w-full
                                bg-zinc-800
                                text-white
                                rounded-lg
                                px-4
                                py-3
                                outline-none
                                focus:ring-2
                                focus:ring-green-500
                            "
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Artist Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="
                                block
                                w-full
                                text-sm
                                text-gray-300
                                file:mr-4
                                file:px-5
                                file:py-2
                                file:rounded-lg
                                file:border-0
                                file:bg-green-500
                                file:text-black
                                file:font-semibold
                                file:cursor-pointer
                            "
            />
          </div>

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="
                                    w-36
                                    h-36
                                    rounded-full
                                    object-cover
                                    mx-auto
                                    border
                                    border-zinc-700
                                "
            />
          )}

          <div className="flex justify-end gap-4 pt-4">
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
                                text-black
                                font-semibold
                                disabled:opacity-50
                            "
            >
              {loading
                ? editArtist
                  ? "Updating..."
                  : "Creating..."
                : editArtist
                  ? "Update Artist"
                  : "Create Artist"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ArtistForm;
