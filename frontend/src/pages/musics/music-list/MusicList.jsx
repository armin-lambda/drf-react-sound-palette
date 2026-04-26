import { useEffect, useState } from "react";
import axios from "axios";

import SearchForm from "../../../components/search-form/SearchForm";
import Pagination from "../../../components/pagination/Pagination";
import MusicCard from "../../../components/music-card/MusicCard";
import styles from "./MusicList.module.css";


const MusicList = ({ musicsURL = null, hideArtist = false }) => {
    const [musics, setMusics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const [query, setQuery] = useState("");
    const [pageNum, setPageNum] = useState(1);
    const [hasNext, setHasNext] = useState(false);
    const [hasPrev, setHasPrev] = useState(false);

    const fetchMusics = async (searchQuery = "", page = 1) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(musicsURL || 'http://localhost:8000/api/musics/', {
                params: {
                    search: searchQuery,
                    page: page,
                },
            });
            setMusics(response.data.results);
            setHasPrev(!!response.data.previous);
            setHasNext(!!response.data.next);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMusics();
    }, []);

    const handleSearchChange = (newQuery) => {
        setQuery(newQuery);
        setPageNum(1);
        fetchMusics(newQuery, 1);
    };

    const handlePageChange = (newPage) => {
        setPageNum(newPage);
        fetchMusics(query, newPage);
    };

    return (
        <div>
            <SearchForm onSearch={handleSearchChange} placeholder="Search music..." />
            
            <div className="content-primary">
                {loading && <div className="state-box">Loading musics...</div>}
                {!loading && error && <div className="state-box">{error}</div>}
                {!loading && !error && musics.length === 0 &&
                    <div className="state-box">There is no music</div>
                }
                
                {!loading && !error && musics.length !== 0 &&
                    <div>
                        <div className={styles.musics_container}>
                            {musics.map((music) => (
                                <MusicCard music={music} hideArtist={hideArtist} key={music.id} />
                            ))}       
                        </div>

                        <Pagination 
                            currentPage={pageNum} 
                            hasNext={hasNext} 
                            hasPrev={hasPrev}
                            onPageChange={handlePageChange} 
                        />
                    </div>
                }
            </div>
        </div>
    );
};

export default MusicList;
