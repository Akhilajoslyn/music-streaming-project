import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import {
  createAlbumThunk,
  updateAlbumThunk,
} from "../../redux/thunks/albumThunk";

function AlbumForm({
  open,

  onClose,

  editAlbum,
}) {
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.albums);

  const { artists } = useSelector((state) => state.artists);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [artist, setArtist] = useState("");

  const [releaseDate, setReleaseDate] = useState("");

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!open) return;

    if (editAlbum) {
      setTitle(editAlbum.title);

      setDescription(editAlbum.description || "");

      setArtist(editAlbum.artist?._id || "");

      setReleaseDate(
        editAlbum.releaseDate ? editAlbum.releaseDate.substring(0, 10) : "",
      );

      setPreview(editAlbum.coverImage);

      setImage(null);
    } else {
      setTitle("");

      setDescription("");

      setArtist("");

      setReleaseDate("");

      setImage(null);

      setPreview("");
    }
  }, [editAlbum, open]);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);

    formData.append("description", description);

    formData.append("artist", artist);

    formData.append("releaseDate", releaseDate);

    if (image) {
      formData.append("image", image);
    }

    try {
      if (editAlbum) {
        await dispatch(
          updateAlbumThunk({
            albumId: editAlbum._id,

            formData,
          }),
        ).unwrap();

        toast.success("Album Updated Successfully");
      } else {
        await dispatch(createAlbumThunk(formData)).unwrap();

        toast.success("Album Created Successfully");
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
                    w-full
                    max-w-xl
                    bg-zinc-900
                    rounded-2xl
                    p-8
                    border
                    border-zinc-800
                "
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white">
            {editAlbum ? "Edit Album" : "Add Album"}
          </h2>

          <button onClick={onClose} className="text-2xl text-gray-400">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-gray-300 block mb-2">Album Title</label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="
                                w-full
                                bg-zinc-800
                                rounded-lg
                                px-4
                                py-3
                                text-white
                                outline-none
                            "
            />
          </div>

          <div>
            <label className="text-gray-300 block mb-2">Description</label>

            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="
                                w-full
                                bg-zinc-800
                                rounded-lg
                                px-4
                                py-3
                                text-white
                                outline-none
                            "
            />
          </div>

          <div>
            <label className="text-gray-300 block mb-2">Artist</label>

            <select
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              required
              className="
                                w-full
                                bg-zinc-800
                                rounded-lg
                                px-4
                                py-3
                                text-white
                            "
            >
              <option value="">Select Artist</option>

              {artists.map((artist) => (
                <option key={artist._id} value={artist._id}>
                  {artist.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-gray-300 block mb-2">Release Date</label>

            <input
              type="date"
              value={releaseDate}
              onChange={(e) => setReleaseDate(e.target.value)}
              className="
                                w-full
                                bg-zinc-800
                                rounded-lg
                                px-4
                                py-3
                                text-white
                            "
            />
          </div>

          <div>
            <label className="text-gray-300 block mb-2">Cover Image</label>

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
                                    rounded-xl
                                    object-cover
                                    mx-auto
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
              disabled={loading}
              className="
                                px-6
                                py-3
                                rounded-lg
                                bg-green-500
                                text-black
                                font-semibold
                            "
            >
              {loading
                ? editAlbum
                  ? "Updating..."
                  : "Creating..."
                : editAlbum
                  ? "Update Album"
                  : "Create Album"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AlbumForm;
