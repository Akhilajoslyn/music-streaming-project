import { useEffect, useState } from "react";

import {

    useDispatch,

    useSelector,

} from "react-redux";

import toast from "react-hot-toast";

import {

    getProfileThunk,

    updateProfileThunk,

    updateProfileImageThunk,

} from "../../redux/thunks/profileThunk";

import {

    updateUser,

} from "../../redux/slices/authSlice";

function Profile() {

    const dispatch = useDispatch();

    const {

        user,

    } = useSelector(

        (state) => state.auth

    );

    const {

        loading,

    } = useSelector(

        (state) => state.profile

    );

    const [

        isEditing,

        setIsEditing,

    ] = useState(false);

    const [

        selectedImage,

        setSelectedImage,

    ] = useState(null);

    const [

        previewImage,

        setPreviewImage,

    ] = useState("");

    const [

        formData,

        setFormData,

    ] = useState({

        name: "",

    });

    useEffect(() => {

        dispatch(

            getProfileThunk()

        )

            .unwrap()

            .then(

                (data) => {

                    dispatch(

                        updateUser(

                            data

                        )

                    );

                }

            );

    }, [dispatch]);

    useEffect(() => {

        if (user) {

            setFormData({

                name: user.name,

            });

            setPreviewImage(

                user.profileImage

            );

        }

    }, [user]);

        /*
    ====================================
    Select Image
    ====================================
    */

    const handleImageSelect = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setSelectedImage(file);

        setPreviewImage(

            URL.createObjectURL(file)

        );

    };

    /*
    ====================================
    Save Profile
    ====================================
    */

    const handleSave = async () => {

        try {

            /*
            ------------------------
            Update Name
            ------------------------
            */

            const updatedUser = await dispatch(

                updateProfileThunk({

                    name: formData.name,

                })

            ).unwrap();

            /*
            ------------------------
            Upload Profile Image
            ------------------------
            */

            if (selectedImage) {

                const imageData = new FormData();

                imageData.append(

                    "image",

                    selectedImage

                );

                await dispatch(

                    updateProfileImageThunk(

                        imageData

                    )

                ).unwrap();

            }

            /*
            ------------------------
            Get Latest User
            ------------------------
            */

            const latestUser = await dispatch(

                getProfileThunk()

            ).unwrap();

            /*
            ------------------------
            Update Auth Slice
            (Navbar will update automatically)
            ------------------------
            */

            dispatch(

                updateUser(

                    latestUser

                )

            );

            /*
            ------------------------
            Update Preview
            ------------------------
            */

            setPreviewImage(

                latestUser.profileImage

            );

            setSelectedImage(null);

            setIsEditing(false);

            toast.success(

                "Profile Updated Successfully"

            );

        }

        catch (error) {

            toast.error(

                error ||

                "Something went wrong"

            );

        };

    };

    /*
    ====================================
    Loading
    ====================================
    */

    if (

        loading ||

        !user

    ) {

        return (

            <div
                className="
                    h-screen
                    flex
                    items-center
                    justify-center
                    text-white
                    text-xl
                "
            >

                Loading...

            </div>

        );

    }

    return (

        <div
            className="
                max-w-6xl
                mx-auto
                py-10
            "
        >

                      <div
                className="
                    bg-zinc-900
                    rounded-3xl
                    shadow-xl
                    p-10
                "
            >

                <h1
                    className="
                        text-4xl
                        font-bold
                        text-white
                        mb-10
                    "
                >

                    My Profile

                </h1>

                <div
                    className="
                        flex
                        gap-12
                    "
                >

                    {/* ==========================
                        Left Side
                    ========================== */}

                    <div
                        className="
                            w-72
                            flex
                            flex-col
                            items-center
                        "
                    >

                        <img

                            src={

                                previewImage ||

                                `https://ui-avatars.com/api/?name=${user.name}`

                            }

                            alt={user.name}

                            className="
                                w-56
                                h-56
                                rounded-full
                                object-cover
                                border-4
                                border-green-500
                                shadow-lg
                            "

                        />

                        {

                            isEditing && (

                                <label
                                    className="
                                        mt-6
                                        bg-green-500
                                        hover:bg-green-600
                                        text-black
                                        font-semibold
                                        px-6
                                        py-3
                                        rounded-xl
                                        cursor-pointer
                                        transition
                                    "
                                >

                                    Choose Image

                                    <input

                                        type="file"

                                        hidden

                                        accept="image/*"

                                        onChange={

                                            handleImageSelect

                                        }

                                    />

                                </label>

                            )

                        }

                    </div>

                    {/* ==========================
                        Right Side
                    ========================== */}

                    <div
                        className="
                            flex-1
                            space-y-6
                        "
                    >

                                              {/* ==========================
                            Name
                        ========================== */}

                        <div>

                            <label
                                className="
                                    block
                                    text-sm
                                    text-gray-400
                                    mb-2
                                "
                            >

                                Name

                            </label>

                            <input

                                type="text"

                                value={formData.name}

                                disabled={!isEditing}

                                onChange={(e) =>

                                    setFormData({

                                        ...formData,

                                        name: e.target.value,

                                    })

                                }

                                className={`
                                    w-full
                                    bg-zinc-800
                                    rounded-xl
                                    p-4
                                    text-white
                                    outline-none
                                    transition
                                    ${
                                        isEditing
                                            ? "border border-green-500"
                                            : "border border-zinc-700"
                                    }
                                `}

                            />

                        </div>

                        {/* ==========================
                            Email
                        ========================== */}

                        <div>

                            <label
                                className="
                                    block
                                    text-sm
                                    text-gray-400
                                    mb-2
                                "
                            >

                                Email

                            </label>

                            <input

                                type="email"

                                value={user.email}

                                disabled

                                className="
                                    w-full
                                    bg-zinc-800
                                    rounded-xl
                                    p-4
                                    text-gray-400
                                    border
                                    border-zinc-700
                                    cursor-not-allowed
                                "

                            />

                        </div>

                        {/* ==========================
                            Member Since
                        ========================== */}

                        <div>

                            <label
                                className="
                                    block
                                    text-sm
                                    text-gray-400
                                    mb-2
                                "
                            >

                                Member Since

                            </label>

                            <input

                                type="text"

                                value={new Date(

                                    user.createdAt

                                ).toLocaleDateString()}

                                disabled

                                className="
                                    w-full
                                    bg-zinc-800
                                    rounded-xl
                                    p-4
                                    text-gray-400
                                    border
                                    border-zinc-700
                                    cursor-not-allowed
                                "

                            />

                        </div>

                                                {/* ==========================
                            Action Buttons
                        ========================== */}

                        <div
                            className="
                                flex
                                gap-4
                                pt-6
                            "
                        >

                            {

                                !isEditing ? (

                                    <button

                                        onClick={() =>

                                            setIsEditing(true)

                                        }

                                        className="
                                            bg-green-500
                                            hover:bg-green-600
                                            text-black
                                            font-semibold
                                            px-8
                                            py-3
                                            rounded-xl
                                            transition
                                        "

                                    >

                                        Edit Profile

                                    </button>

                                ) : (

                                    <>

                                        <button

                                            onClick={handleSave}

                                            className="
                                                bg-green-500
                                                hover:bg-green-600
                                                text-black
                                                font-semibold
                                                px-8
                                                py-3
                                                rounded-xl
                                                transition
                                            "

                                        >

                                            Save Changes

                                        </button>

                                        <button

                                            onClick={() => {

                                                setIsEditing(false);

                                                setSelectedImage(null);

                                                setPreviewImage(

                                                    user.profileImage

                                                );

                                                setFormData({

                                                    name: user.name,

                                                });

                                            }}

                                            className="
                                                bg-zinc-700
                                                hover:bg-zinc-600
                                                text-white
                                                font-semibold
                                                px-8
                                                py-3
                                                rounded-xl
                                                transition
                                            "

                                        >

                                            Cancel

                                        </button>

                                    </>

                                )

                            }

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Profile;