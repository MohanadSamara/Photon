import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import styles from './AcCurrent.module.css';

function AcCurrent() {
    return (
        <div>
            <Header />
            <div className={styles.container}>
                <h1>AC CURRENT</h1>
                <p>Details about AC current...</p>
            </div>
            <Footer />
        </div>
    );
}

export default AcCurrent;