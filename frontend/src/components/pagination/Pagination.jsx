import styles from "./Pagination.module.css";


const Pagination = ({ currentPage, hasNext, hasPrev, onPageChange }) => {
    const handlePrev = () => {
        if (hasPrev) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (hasNext) {
            onPageChange(currentPage + 1);
        }
    };

    return (
        <div className={styles.pagination}>
            <button 
                onClick={handlePrev} 
                disabled={!hasPrev}
                className={styles.page_btn}
            >
                Previous
            </button>
            
            <span className={styles.page_info}>
                Page {currentPage}
            </span>

            <button 
                onClick={handleNext} 
                disabled={!hasNext}
                className={styles.page_btn}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
