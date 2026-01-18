import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Link } from 'react-router-dom';
import styles from './GICProducts.module.css';
import GIC from '../assets/GIC.png';

function GICProducts() {
    return (
        <div>
            <Header />
            <div className={styles.container}>
                <h1>GIC Products</h1>
                <div className={styles.productsGrid}>
                    <div className={styles.productCard}>
                        <img src={GIC} alt="GIC" className={styles.productImage} />
                        <Link to="/alarm-annunciators">
                            <button className={styles.productButton}>ALARM ANNUNCIATORS</button>
                        </Link>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default GICProducts;