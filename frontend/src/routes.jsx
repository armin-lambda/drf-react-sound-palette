import Home from "./pages/home/Home";
import ArtistList from "./pages/artists/artist-list/ArtistList";
import ArtistDetail from "./pages/artists/artist-detail/ArtistDetail";
import MusicList from "./pages/musics/music-list/MusicList";
import MusicDetail from "./pages/musics/music-detail/MusicDetail";


const routes = [
    {
        path: "/",
        element: <Home />,
    },

    {
        path: "/artists/",
        element: <ArtistList />,
    },
    {
        path: "/artists/:slug/",
        element: <ArtistDetail />,
    },

    {
        path: "/musics/",
        element: <MusicList />,
    },
    {
        path: "/musics/:slug/",
        element: <MusicDetail />,
    },
];

export default routes;
