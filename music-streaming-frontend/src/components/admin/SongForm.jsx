import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import { createSongThunk, updateSongThunk } from "../../redux/thunks/songThunk";

function SongForm({
  open,

  onClose,

  editSong = null,
}) {
  const dispatch = useDispatch();

  const { artists } = useSelector((state) => state.artists);

  const { albums } = useSelector((state) => state.albums);

  const { genres } = useSelector((state) => state.genres);

  const { loading } = useSelector((state) => state.songs);

  const [title, setTitle] = useState("");

  const [artist, setArtist] = useState("");

  const [album, setAlbum] = useState("");

  const [genre, setGenre] = useState("");

  const [cover, setCover] = useState(null);

  const [audio, setAudio] = useState(null);

  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!open) return;

    if (editSong) {
      setTitle(editSong.title || "");

      setArtist(editSong.artist?._id || "");

      setAlbum(editSong.album?._id || "");

      setGenre(editSong.genre?._id || "");

      setPreview(editSong.coverImage || "");

      setCover(null);

      setAudio(null);
    } else {
      setTitle("");

      setArtist("");

      setAlbum("");

      setGenre("");

      setCover(null);

      setAudio(null);

      setPreview("");
    }
  }, [editSong, open]);

  const handleCover = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setCover(file);

    setPreview(URL.createObjectURL(file));
  };

  const handleAudio = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setAudio(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);

    formData.append("artist", artist);

    formData.append("album", album);

    formData.append("genre", genre);

    if (cover) {
      formData.append("cover", cover);
    }

    if (audio) {
      formData.append("audio", audio);
    }

    try {
      if (editSong) {
        await dispatch(
          updateSongThunk({
            songId: editSong._id,

            data: formData,
          }),
        ).unwrap();

        toast.success("Song Updated Successfully");
      } else {
        await dispatch(createSongThunk(formData)).unwrap();

        toast.success("Song Uploaded Successfully");
      }

      onClose();
    } catch (error) {
      toast.error(error || "Something went wrong");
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
                    w-full
                    max-w-2xl
                    bg-zinc-900
                    rounded-2xl
                    p-8
                    border
                    border-zinc-800
                    shadow-2xl
                    max-h-[90vh]
                    overflow-y-auto
                "
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">
            {editSong ? "Edit Song" : "Upload Song"}
          </h2>

          <button
            onClick={onClose}
            className="
                            text-gray-400
                            hover:text-white
                            text-2xl
                        "
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2">Song Title</label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter Song Title"
              className="
                                w-full
                                bg-zinc-800
                                rounded-lg
                                px-4
                                py-3
                                text-white
                                outline-none
                                focus:ring-2
                                focus:ring-green-500
                            "
              required
            />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div>
              <label className="block text-gray-300 mb-2">Artist</label>

              <select
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                className="
                                    w-full
                                    bg-zinc-800
                                    rounded-lg
                                    px-4
                                    py-3
                                    text-white
                                    outline-none
                                "
                required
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
              <label className="block text-gray-300 mb-2">Album</label>

              <select
                value={album}
                onChange={(e) => setAlbum(e.target.value)}
                className="
                                    w-full
                                    bg-zinc-800
                                    rounded-lg
                                    px-4
                                    py-3
                                    text-white
                                    outline-none
                                "
                required
              >
                <option value="">Select Album</option>

                {albums.map((album) => (
                  <option key={album._id} value={album._id}>
                    {album.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Genre</label>

              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="
                                    w-full
                                    bg-zinc-800
                                    rounded-lg
                                    px-4
                                    py-3
                                    text-white
                                    outline-none
                                "
                required
              >
                <option value="">Select Genre</option>

                {genres.map((genre) => (
                  <option key={genre._id} value={genre._id}>
                    {genre.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="block text-gray-300 font-medium">
                Cover Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleCover}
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

              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="
                                            w-36
                                            h-36
                                            rounded-xl
                                            object-cover
                                            border
                                            border-zinc-700
                                        "
                />
              )}
            </div>

            <div className="space-y-3">
              <label className="block text-gray-300 font-medium">
                Audio File
              </label>

              <input
                type="file"
                accept="audio/*"
                onChange={handleAudio}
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

              {audio && (
                <p className="text-green-400 text-sm">🎵 {audio.name}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="
                                px-6
                                py-3
                                rounded-lg
                                bg-zinc-700
                                hover:bg-zinc-600
                                text-white
                                transition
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
                                transition
                                disabled:opacity-50
                                disabled:cursor-not-allowed
                            "
            >
              {loading
                ? editSong
                  ? "Updating..."
                  : "Uploading..."
                : editSong
                  ? "Update Song"
                  : "Upload Song"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SongForm;
