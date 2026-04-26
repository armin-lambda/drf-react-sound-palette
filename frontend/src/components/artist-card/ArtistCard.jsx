import { Link } from "react-router-dom";

import DefaultArtistAndMusicImage from "../../images/default_artist_and_music_image.jpg";
import styles from "./ArtistCard.module.css";


const ArtistCard = ({ artist }) => {
    return (
        <div className={styles.artist_card} key={artist.id}>
            <Link to={`/artists/${artist.slug}`} className={styles.artist_link}>
                <img
                    src={artist.image || DefaultArtistAndMusicImage}
                    alt={`${artist.slug}-image`}
                    className={styles.artist_img}
                />
            </Link>
            <span className={styles.artist_name}>{artist.name}</span>
        </div>
    );
};

export default ArtistCard;
