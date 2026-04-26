import { useState } from "react";
import styles from "./SearchForm.module.css";

const SearchForm = ({ onSearch, placeholder = "Search music..." }) => {
    const [search, setSearch] = useState("");
    const [hasSearched, setHasSearched] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const query = search.trim();
        setHasSearched(true);
        onSearch(query);
    };

    const handleClear = (e) => {
        e.preventDefault();
        setSearch("");
        setHasSearched(false);
        onSearch("");
    };

    return (
        <form className={styles.search_form} onSubmit={handleSubmit}>
            <input
                type="text"
                name="search"
                placeholder={placeholder}
                autoComplete="off"
                required={true}
                className={styles.search_input}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <input
                type="submit"
                value="Search"
                className={styles.search_btn}
            />
            {hasSearched && (
                <input
                    type="button"
                    value="Clear"
                    className={styles.search_btn}
                    onClick={handleClear}
                />
            )}
        </form>
    );
};

export default SearchForm;
