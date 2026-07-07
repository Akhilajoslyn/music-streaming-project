import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import Swal from "sweetalert2";

import { FaSearch } from "react-icons/fa";

import {

  getGenresThunk,

  deleteGenreThunk,

  searchGenresThunk,

} from "../../redux/thunks/genreThunk";

import GenreForm from "../../components/admin/GenreForm";

import GenreTable from "../../components/admin/GenreTable";

function Genres() {

  const dispatch = useDispatch();

  const {

    genres,

    loading,

  } = useSelector(

    (state) => state.genres

  );

  const [open, setOpen] = useState(false);

  const [editGenre, setEditGenre] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {

    loadData();

  }, []);

  useEffect(() => {

    

      if (search.trim() === "") {
        return;
      }

      const delay = setTimeout(() => {

        dispatch(searchGenresThunk(search));

      

    }, 400);

    return () => clearTimeout(delay);

  }, [search, dispatch]);

  const loadData = () => {

    dispatch(getGenresThunk());

  };

  const handleCreate = () => {

    setEditGenre(null);

    setOpen(true);

  };

  const handleEdit = (genre) => {

    setEditGenre(genre);

    setOpen(true);

  };

  const handleDelete = async (genreId) => {

    const result = await Swal.fire({

      title: "Delete Genre?",

      text: "This action cannot be undone.",

      icon: "warning",

      showCancelButton: true,

      confirmButtonColor: "#22c55e",

      cancelButtonColor: "#ef4444",

      confirmButtonText: "Delete",

      background: "#18181b",

      color: "#fff",

    });

    if (!result.isConfirmed) return;

    try {

      await dispatch(

        deleteGenreThunk(genreId)

      ).unwrap();

      Swal.fire({

        icon: "success",

        title: "Deleted",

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

      <div className="flex justify-between items-start">

        <div>

          <h1 className="text-4xl font-bold text-white">

            Genres

          </h1>

          <p className="text-gray-400 mt-2">

            Manage all genres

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

              placeholder="Search genres..."

              value={search}

              onChange={(e) => setSearch(e.target.value)}

              className="
                                w-80
                                pl-11
                                pr-4
                                py-3
                                rounded-xl
                                bg-zinc-800
                                text-white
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
                        "

          >

            + Add Genre

          </button>

        </div>

      </div>

      <GenreTable

        genres={genres}

        loading={loading}

        onEdit={handleEdit}

        onDelete={handleDelete}

      />

      <GenreForm

        open={open}

        editGenre={editGenre}

        onClose={() => {

          setOpen(false);

          loadData();

        }}

      />

    </div>

  );

}

export default Genres;