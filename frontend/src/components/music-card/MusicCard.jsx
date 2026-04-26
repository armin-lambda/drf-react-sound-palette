import { Link } from "react-router-dom";

import DefaultArtistAndMusicImage from "../../images/default_artist_and_music_image.jpg";
import styles from "./MusicCard.module.css";


const MusicCard = ({ music, hideArtist = false }) => {
    return (
        <div className={styles.music_card} key={music.id}>
            <Link to={`/musics/${music.slug}/`} className={styles.music_link}>
                <img
                    src={music.image || DefaultArtistAndMusicImage}
                    alt={`${music.slug}-image`}
                    className={styles.music_img}
                />
            </Link>

            <div className={styles.music_meta}>
                <span className={styles.music_name}>{music.name}</span>
                {hideArtist ? null : <span className={styles.artist_name}>{music.artist?.name || "Unknown"}</span>}
            </div>

            <audio controls controlsList="nodownload noplaybackrate" className={styles.music_controls}>
                <source src={music.audio} type="audio/mpeg" />
            </audio>
        </div>
    );
};

export default MusicCard;