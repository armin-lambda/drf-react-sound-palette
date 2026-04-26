import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import MusicList from "../../musics/music-list/MusicList";
import DefaultArtistAndMusicImage from "../../../images/default_artist_and_music_image.jpg";
import styles from "./ArtistDetail.module.css";


const ArtistDetail = () => {
    const [artist, setArtist] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { slug } = useParams();

    const fetchArtist = async (slug) => {
        try {
            const response = await axios.get(`http://localhost:8000/api/artists/${slug}`);
            setArtist(response.data);
            setLoading(false);
        } catch (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArtist(slug);
    }, [slug]);

    if (loading) return <div className="state-box">Loading artist...</div>;
    if (!loading && error) return <div className="state-box">{error}</div>;

    return (
        <div>
            <div className={styles.artist_info}>
                <img
                    src={artist.image || DefaultArtistAndMusicImage}
                    alt={`${artist.slug}-image`}
                    className={styles.artist_img}
                />
                <span className={styles.artist_name}>{artist.name}</span>
            </div>

            <MusicList musicsURL={artist.music_list_url} hideArtist={true} />
        </div>
    );
};

export default ArtistDetail;
