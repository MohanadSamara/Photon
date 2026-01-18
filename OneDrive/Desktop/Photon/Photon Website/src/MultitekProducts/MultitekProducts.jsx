import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Link } from 'react-router-dom';
import styles from './MultitekProducts.module.css';
import Multitek from '../assets/Multitek.png';

function MultitekProducts() {
    return (
        <div>
            <Header />
            <div className={styles.container}>
                <h1>Multitek Products</h1>
                <div className={styles.productsGrid}>
                    <div className={styles.productCard}>
                        <img src={Multitek} alt="Multitek" className={styles.productImage} />
                        <Link to="/active-power">
                            <button className={styles.productButton}>ACTIVE POWER</button>
                        </Link>
                    </div>
                    <div className={styles.productCard}>
                        <img src={Multitek} alt="Multitek" className={styles.productImage} />
                        <Link to="/ac-current">
                            <button className={styles.productButton}>AC CURRENT</button>
                        </Link>
                    </div>
                    <div className={styles.productCard}>
                        <img src={Multitek} alt="Multitek" className={styles.productImage} />
                        <Link to="/ac-voltage">
                            <button className={styles.productButton}>AC VOLTAGE</button>
                        </Link>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default MultitekProducts;