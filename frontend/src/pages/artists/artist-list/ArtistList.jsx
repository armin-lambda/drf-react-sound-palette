import { useEffect, useState } from "react";
import axios from "axios";

import SearchForm from "../../../components/search-form/SearchForm";
import Pagination from "../../../components/pagination/Pagination";
import ArtistCard from "../../../components/artist-card/ArtistCard";
import styles from "./ArtistList.module.css";

const ArtistList = () => {
    const [artists, setArtists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const [query, setQuery] = useState("");
    const [pageNum, setPageNum] = useState(1);
    const [hasNext, setHasNext] = useState(false);
    const [hasPrev, setHasPrev] = useState(false);

    const fetchArtists = async (searchQuery = "", page = 1) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get('http://localhost:8000/api/artists/', {
                params: {
                    search: searchQuery,
                    page: page,
                },
            });
            setArtists(response.data.results);
            setHasPrev(!!response.data.previous);
            setHasNext(!!response.data.next);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArtists();
    }, []);

    const handleSearchChange = (newQuery) => {
        setQuery(newQuery);
        setPageNum(1);
        fetchArtists(newQuery, 1);
    };

    const handlePageChange = (newPage) => {
        setPageNum(newPage);
        fetchArtists(query, newPage);
    };

    return (
        <div>
            <SearchForm onSearch={handleSearchChange} placeholder="Search artist..." />
            
            <div className="content-primary">
                {loading && <div className="state-box">Loading artists...</div>}
                {!loading && error && <div className="state-box">{error}</div>}
                {!loading && !error && artists.length === 0 &&
                    <div className="state-box">There is no artist...</div>
                }

                {!loading && !error && artists.length !== 0 &&
                    <div className={styles.artists_container}>        
                        {artists.map((artist) => (
                            <ArtistCard artist={artist} key={artist.id} />
                        ))}
                    </div>
                }

                {!loading && !error && artists.length !== 0 &&
                    <Pagination 
                        currentPage={pageNum} 
                        hasNext={hasNext} 
                        hasPrev={hasPrev}
                        onPageChange={handlePageChange} 
                    />
                }
            </div>
        </div>
    );
};

export default ArtistList;
