import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

import DefaultArtistAndMusicImage from "../../../images/default_artist_and_music_image.jpg";
import MusicCard from "../../../components/music-card/MusicCard";
import musicStyles from "../music-list/MusicList.module.css";
import styles from "./MusicDetail.module.css";


const MusicDetail = () => {
    const [music, setMusic] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { slug } = useParams();

    const fetchMusic = async (slug) => {
        try {
            const response = await axios.get(`http://localhost:8000/api/musics/${slug}`);
            setMusic(response.data);
            setLoading(false);
        } catch (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMusic(slug);
    }, [slug]);

    if (loading) return <div className="state-box">Loading music...</div>;
    if (!loading && error) return <div className="state-box">{error}</div>;

    return (
        <div>
            <div className={styles.music_view}>
                <img
                    src={music.image || DefaultArtistAndMusicImage}
                    alt={`${music.slug}-image`}
                    className={styles.music_img}
                />
                <div className={styles.music_info}>
                    <span className={styles.music_name}>{music.name}</span>
                    <Link
                        to={music.artist ? `/artists/${music.artist.slug}` : null}
                        className={styles.artist_name}
                    >
                        {music.artist?.name || "Unknown"}
                    </Link>
                    <audio controls controlsList="nodownload noplaybackrate" className={styles.music_controls}>
                        <source src={music.audio} type="audio/mpeg" />
                    </audio>
                </div>
            </div>

            {music.related_musics.length !== 0 &&
                <div>
                    <div className={styles.title_box}>Related Musics</div>

                    <div className={musicStyles.musics_container}>
                        {music.related_musics.map((music) => (
                            <MusicCard music={music} key={music.id} />
                        ))}
                    </div>
                </div>
            }
        </div>
    );
};

export default MusicDetail;
