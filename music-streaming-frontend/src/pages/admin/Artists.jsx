import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import Swal from "sweetalert2";

import {

    getArtistsThunk,

    deleteArtistThunk,

    searchArtistsThunk,

} from "../../redux/thunks/artistThunk";

import ArtistForm from "../../components/admin/ArtistForm";

import ArtistTable from "../../components/admin/ArtistTable";

import { FaSearch } from "react-icons/fa";

function Artists() {

    const dispatch = useDispatch();

    const {

        artists,

        loading,

    } = useSelector(

        (state) => state.artists

    );

    const [open, setOpen] = useState(false);

    const [editArtist, setEditArtist] = useState(null);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadData();

    }, []);

    useEffect(() => {

    if (search.trim() === "") {
        return;
    }

    const delay = setTimeout(() => {

        dispatch(searchArtistsThunk(search));

    }, 400);

    return () => clearTimeout(delay);

}, [search, dispatch]);

    const loadData = () => {

        dispatch(getArtistsThunk());

    };

    const handleCreate = () => {

        setEditArtist(null);

        setOpen(true);

    };

    const handleEdit = (artist) => {

        setEditArtist(artist);

        setOpen(true);

    };

    const handleDelete = async (artistId) => {

        const result = await Swal.fire({

            title: "Delete Artist?",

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

                deleteArtistThunk(artistId)

            ).unwrap();

            Swal.fire({

                icon: "success",

                title: "Deleted",

                text: "Artist deleted successfully",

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

            Artists

        </h1>

        <p className="text-gray-400 mt-2">

            Manage all artists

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

                placeholder="Search artists..."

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

            + Add Artist

        </button>

    </div>

</div>

            <ArtistTable

                artists={artists}

                loading={loading}

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <ArtistForm

                open={open}

                onClose={() => {

                    setOpen(false);

                    loadData();

                }}

                editArtist={editArtist}

            />

        </div>

    );

}

export default Artists;