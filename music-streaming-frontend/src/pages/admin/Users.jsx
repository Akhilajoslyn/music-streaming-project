import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import Swal from "sweetalert2";

import { FaSearch } from "react-icons/fa";

import {

    getUsersThunk,

    searchUsersThunk,

    updateUserRoleThunk,

    toggleUserStatusThunk,

    deleteUserThunk,

} from "../../redux/thunks/userThunk";

import UserTable from "../../components/admin/UserTable";

function Users() {

    const dispatch = useDispatch();

    const {

        users,

        loading,

    } = useSelector(

        (state) => state.users

    );

    const [search, setSearch] = useState("");

    useEffect(() => {

        dispatch(getUsersThunk());

    }, [dispatch]);

    useEffect(() => {

        if (search.trim() === "") return;

        const delay = setTimeout(() => {

            dispatch(

                searchUsersThunk(search)

            );

        }, 400);

        return () => clearTimeout(delay);

    }, [search, dispatch]);

    const loadUsers = () => {

        dispatch(getUsersThunk());

    };

    const handleRole = async (

        user

    ) => {

        const role =

            user.role === "ADMIN"

                ? "USER"

                : "ADMIN";

        try {

            await dispatch(

                updateUserRoleThunk({

                    userId: user._id,

                    role,

                })

            ).unwrap();

            loadUsers();

        }

        catch (err) {

            Swal.fire(

                "Error",

                err,

                "error"

            );

        }

    };

    const handleStatus = async (

        user

    ) => {

        try {

            await dispatch(

                toggleUserStatusThunk(

                    user._id

                )

            ).unwrap();

            loadUsers();

        }

        catch (err) {

            Swal.fire(

                "Error",

                err,

                "error"

            );

        }

    };

    const handleDelete = async (

        user

    ) => {

        const result =

            await Swal.fire({

                title: "Delete User?",

                text: "This action cannot be undone.",

                icon: "warning",

                showCancelButton: true,

                confirmButtonText: "Delete",

            });

        if (!result.isConfirmed) return;

        try {

            await dispatch(

                deleteUserThunk(

                    user._id

                )

            ).unwrap();

            loadUsers();

        }

        catch (err) {

            Swal.fire(

                "Error",

                err,

                "error"

            );

        }

    };

    return (

        <div className="space-y-8">

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-4xl font-bold text-white">

                        Users

                    </h1>

                    <p className="text-gray-400 mt-2">

                        Manage all users

                    </p>

                </div>

                <div className="relative">

                    <FaSearch

                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"

                    />

                    <input

                        value={search}

                        onChange={(e) =>

                            setSearch(e.target.value)

                        }

                        placeholder="Search Users..."

                        className="

                            w-80

                            pl-10

                            py-3

                            bg-zinc-800

                            text-white

                            rounded-xl

                            border

                            border-zinc-700

                        "

                    />

                </div>

            </div>

            <UserTable

                users={users}

                loading={loading}

                onRole={handleRole}

                onStatus={handleStatus}

                onDelete={handleDelete}

            />

        </div>

    );

}

export default Users;