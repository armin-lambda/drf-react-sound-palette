import { Link } from "react-router-dom";

import styles from "./SiteHeader.module.css";


const SiteHeader = () => {
    return (
        <div className={styles.site_header}>
            <Link to="/" className={styles.site_header_link}>Home</Link>
            <Link to="/artists/" className={styles.site_header_link}>Artists</Link>
            <Link to="/musics/" className={styles.site_header_link}>Musics</Link>
        </div>
    );
};

export default SiteHeader;
