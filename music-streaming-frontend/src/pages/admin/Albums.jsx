import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import Swal from "sweetalert2";

import { FaSearch } from "react-icons/fa";

import {

  getAlbumsThunk,

  deleteAlbumThunk,

  searchAlbumsThunk,

} from "../../redux/thunks/albumThunk";

import {

  getArtistsThunk,

} from "../../redux/thunks/artistThunk";

import AlbumForm from "../../components/admin/AlbumForm";

import AlbumTable from "../../components/admin/AlbumTable";

function Albums() {

  const dispatch = useDispatch();

  const {

    albums,

    loading,

  } = useSelector(

    (state) => state.albums

  );

  const [open, setOpen] = useState(false);

  const [editAlbum, setEditAlbum] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {

    loadData();

  }, []);

  useEffect(() => {

      if (search.trim() === "") {
        return;
      }

      const delay = setTimeout(() => {

     

        dispatch(

          searchAlbumsThunk(search)

        );

      

    }, 400);

    return () => clearTimeout(delay);

  }, [search, dispatch]);

  const loadData = () => {

    dispatch(getAlbumsThunk());

    dispatch(getArtistsThunk());

  };

  const handleCreate = () => {

    setEditAlbum(null);

    setOpen(true);

  };

  const handleEdit = (album) => {

    setEditAlbum(album);

    setOpen(true);

  };

  const handleDelete = async (albumId) => {

    const result = await Swal.fire({

      title: "Delete Album?",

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

        deleteAlbumThunk(albumId)

      ).unwrap();

      Swal.fire({

        icon: "success",

        title: "Deleted",

        text: "Album deleted successfully.",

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

            Albums

          </h1>

          <p className="text-gray-400 mt-2">

            Manage all albums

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

              placeholder="Search albums..."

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

            + Add Album

          </button>

        </div>

      </div>

      <AlbumTable

        albums={albums}

        loading={loading}

        onEdit={handleEdit}

        onDelete={handleDelete}

      />

      <AlbumForm

        open={open}

        onClose={() => {

          setOpen(false);

          loadData();

        }}

        editAlbum={editAlbum}

      />

    </div>

  );

}

export default Albums;