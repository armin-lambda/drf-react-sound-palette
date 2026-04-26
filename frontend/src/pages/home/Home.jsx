import styles from "./Home.module.css";

const Home = () => {
    return (
        <div className={styles.home_container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Sound Palette</h1>
                <p className={styles.description}>
                    Welcome to Sound Palette. This application is built using 
                    <strong> Django</strong>, <strong>DRF</strong>, and <strong>React</strong>.
                </p>
                <p className={styles.subtitle}>
                    Explore music and artists with a modern, responsive interface.
                </p>
                
                <div className={styles.github_link}>
                    <a 
                        href="https://github.com/armin-lambda/drf-react-sound-palette" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.github_btn}
                    >
                        View on GitHub
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Home;
