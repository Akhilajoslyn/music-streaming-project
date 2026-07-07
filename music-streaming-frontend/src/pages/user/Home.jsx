import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import {

  getSongsThunk,

} from "../../redux/thunks/songThunk";

import ArtistSection from "../../components/home/ArtistSection";
import AlbumSection from "../../components/home/AlbumSection";

import { getArtistsThunk } from "../../redux/thunks/artistThunk";
import { getAlbumsThunk } from "../../redux/thunks/albumThunk";


import MusicSection from "../../components/home/MusicSection";

function Home() {

  const dispatch = useDispatch();


  const hour = new Date().getHours();

let greeting = "";

if (hour >= 5 && hour < 12) {

    greeting = "Good Morning";

}

else if (hour >= 12 && hour < 17) {

    greeting = "Good Afternoon";

}

else if (hour >= 17 && hour < 21) {

    greeting = "Good Evening";

}

else {

    greeting = "Good Night";

}

  const {

    songs,

  } = useSelector(

    (state) => state.songs

  );


  const {

    artists,

  } = useSelector(

    (state) => state.artists

  );

  const {

    albums,

  } = useSelector(

    (state) => state.albums

  );

  useEffect(() => {

    dispatch(

      getSongsThunk({

        page: 1,

        limit: 20,

      })

    );

    dispatch(

      getArtistsThunk()

    );

    dispatch(

      getAlbumsThunk()

    );

  }, [dispatch]);

  return (

    <div className="space-y-10 p-8 overflow-x-hidden">

      <div>

        <h1 className="text-4xl font-bold text-white">

          {greeting} 👋


        </h1>

        <p className="text-gray-400 mt-2">

          Discover your favorite music.

        </p>

      </div>

      <MusicSection

        title="🔥 Trending Songs"

        subtitle="Most played songs"

        songs={songs}

      />

      <ArtistSection

        title="🎤 Popular Artists"

        subtitle="Top South Indian Artists"

        artists={artists}

      />

      <AlbumSection

        title="💿 Latest Albums"

        subtitle="Recently Added Albums"

        albums={albums}

      />

    </div>

  );

}

export default Home;