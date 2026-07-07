import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import {

    getFavoritesThunk,

} from "../../redux/thunks/favoriteThunk";

import SongCard from "../../components/home/SongCard";

function Favorites() {

    const dispatch = useDispatch();

    const {

        favorites,

        loading,

    } = useSelector(

        (state) => state.favorites

    );

    useEffect(() => {

        dispatch(

            getFavoritesThunk()

        );

    }, [dispatch]);

    /*
    ====================================
    Remove Deleted Songs
    ====================================
    */

    const validFavorites = favorites.filter(

        (favorite) => favorite.song

    );

    if (loading) {

        return (

            <div className="text-white">

                Loading Favorites...

            </div>

        );

    }

    return (

        <div className="space-y-8 pb-24">

            <div>

                <h1 className="text-4xl font-bold text-white">

                    ❤️ Favorites

                </h1>

                <p className="text-gray-400 mt-2">

                    Listen to your favourite songs.

                </p>

            </div>

            {

                validFavorites.length === 0

                    ? (

                        <div
                            className="
                                h-80
                                flex
                                flex-col
                                justify-center
                                items-center
                                bg-zinc-900
                                rounded-2xl
                            "
                        >

                            <h2 className="text-3xl text-white">

                                No Favorite Songs

                            </h2>

                            <p className="text-gray-400 mt-3">

                                Click the ❤️ icon to add songs.

                            </p>

                        </div>

                    )

                    : (

                        <div
                            className="
                                grid
                                grid-cols-1
                                md:grid-cols-2
                                lg:grid-cols-4
                                xl:grid-cols-5
                                gap-6
                            "
                        >

                            {

                                validFavorites.map(

                                    (favorite) => (

                                        <SongCard

                                            key={favorite._id}

                                            song={favorite.song}

                                            queue={

                                                validFavorites.map(

                                                    (fav) => fav.song

                                                )

                                            }

                                        />

                                    )

                                )

                            }

                        </div>

                    )

            }

        </div>

    );

}

export default Favorites;