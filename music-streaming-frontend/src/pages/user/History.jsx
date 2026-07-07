import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import SongCard from "../../components/home/SongCard";

import {

    getHistoryThunk,

    clearHistoryThunk,

} from "../../redux/thunks/historyThunk";

function History() {

    const dispatch = useDispatch();

    const {

        history,

        loading,

    } = useSelector(

        (state) => state.history

    );

    useEffect(() => {

        dispatch(

            getHistoryThunk({

                page: 1,

                limit: 100,

                sort: "latest",

            })

        );

    }, [dispatch]);

    /*
    ====================================
    Remove Deleted Songs
    ====================================
    */

    const validHistory = history.filter(

        (item) => item.song

    );

    const handleClear = async () => {

        try {

            await dispatch(

                clearHistoryThunk()

            ).unwrap();

            toast.success(

                "History Cleared"

            );

        }

        catch (err) {

            toast.error(

                err

            );

        }

    };

    return (

        <div className="space-y-8 pb-24">

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-4xl font-bold text-white">

                        Recently Played

                    </h1>

                    <p className="text-gray-400 mt-2">

                        Songs you listened to recently

                    </p>

                </div>

                {

                    validHistory.length > 0 &&

                    <button

                        onClick={handleClear}

                        className="
                            bg-red-500
                            hover:bg-red-600
                            px-5
                            py-3
                            rounded-xl
                            text-white
                        "

                    >

                        Clear History

                    </button>

                }

            </div>

            {

                loading ?

                (

                    <p className="text-gray-400">

                        Loading...

                    </p>

                )

                :

                validHistory.length === 0 ?

                (

                    <div

                        className="
                            h-72
                            flex
                            items-center
                            justify-center
                            bg-zinc-900
                            rounded-2xl
                            text-gray-400
                        "

                    >

                        No Recently Played Songs

                    </div>

                )

                :

                (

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

                            validHistory.map(

                                (item) => (

                                    <SongCard

                                        key={item._id}

                                        song={item.song}

                                        queue={

                                            validHistory.map(

                                                (historyItem) =>

                                                    historyItem.song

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

export default History;