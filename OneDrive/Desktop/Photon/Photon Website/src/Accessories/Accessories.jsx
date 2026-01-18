import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import styles from './Accessories.module.css';

function Accessories() {
    return (
        <div>
            <Header />
            <div className={styles.container}>
                <h1>ACCESSORIES</h1>
                <p>Details about accessories...</p>
            </div>
            <Footer />
        </div>
    );
}

export default Accessories;