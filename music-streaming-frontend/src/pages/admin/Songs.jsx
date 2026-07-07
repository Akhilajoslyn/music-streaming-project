import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import Swal from "sweetalert2";
import { FaSearch } from "react-icons/fa";

import {

    getSongsThunk,

    deleteSongThunk,

    searchSongsThunk,

} from "../../redux/thunks/songThunk";

import {
  getArtistsThunk,
} from "../../redux/thunks/artistThunk";

import {
  getAlbumsThunk,
} from "../../redux/thunks/albumThunk";

import {
  getGenresThunk,
} from "../../redux/thunks/genreThunk";

import SongForm from "../../components/admin/SongForm";
import SongTable from "../../components/admin/SongTable";

function Songs() {

  const dispatch = useDispatch();

  const { songs, loading } = useSelector(
    (state) => state.songs
  );

  const [open, setOpen] = useState(false);

  const [editSong, setEditSong] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {

    loadData();

  }, []);


  useEffect(() => {

    if (search.trim() === "") return;

    const delay = setTimeout(() => {

        dispatch(searchSongsThunk(search));

    }, 400);

    return () => clearTimeout(delay);

}, [search, dispatch]);

  const loadData = () => {

    dispatch(
      getSongsThunk({
        page: 1,
        limit: 100,
      })
    );

    dispatch(getArtistsThunk());

    dispatch(getAlbumsThunk());

    dispatch(getGenresThunk());

  };

  const handleCreate = () => {

    setEditSong(null);

    setOpen(true);

  };

  const handleEdit = (song) => {

    setEditSong(song);

    setOpen(true);

  };

  const handleDelete = async (songId) => {

    const result = await Swal.fire({

        title: "Delete Song?",

        text: "You won't be able to recover this song.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#22c55e",

        cancelButtonColor: "#ef4444",

        confirmButtonText: "Yes, Delete",

        cancelButtonText: "Cancel",

        background: "#18181b",

        color: "#fff",

    });

    if (!result.isConfirmed) return;

    try {

        await dispatch(
            deleteSongThunk(songId)
        ).unwrap();

        Swal.fire({

            icon: "success",

            title: "Deleted!",

            text: "Song deleted successfully.",

            timer: 1500,

            showConfirmButton: false,

            background: "#18181b",

            color: "#fff",

        });

        loadData();

    }

    catch (err) {

        Swal.fire({

            icon: "error",

            title: "Error",

            text: err,

            background: "#18181b",

            color: "#fff",

        });

    }

};

  return (

    <div className="space-y-8">

      <div className="mb-8">

    <div className="flex justify-between items-start">

        <div>

            <h1 className="text-4xl font-bold text-white">

                Songs

            </h1>

            <p className="text-gray-400 mt-2">

                Manage all songs

            </p>

        </div>

        <div className="flex items-center gap-4">

            <div className="relative">

                <FaSearch
                    className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        text-gray-500
                    "
                />

                <input
                    type="text"
                    placeholder="Search songs..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="
                        w-80
                        pl-11
                        pr-4
                        py-3
                        rounded-xl
                        bg-zinc-800
                        text-white
                        placeholder:text-gray-500
                        border
                        border-zinc-700
                        outline-none
                        focus:border-green-500
                    "
                />

            </div>

            <button
                onClick={handleCreate}
                className="
                    bg-green-500
                    hover:bg-green-600
                    text-black
                    font-semibold
                    px-6
                    py-3
                    rounded-xl
                    transition
                "
            >

                + Upload Song

            </button>

        </div>

    </div>

</div>

      

      <SongTable

        songs={songs}

        loading={loading}

        onEdit={handleEdit}

        onDelete={handleDelete}

      />

      <SongForm

        open={open}

        editSong={editSong}

        onClose={() => {

          setOpen(false);

          setEditSong(null);

          loadData();

        }}

      />

    </div>

  );

}

export default Songs;