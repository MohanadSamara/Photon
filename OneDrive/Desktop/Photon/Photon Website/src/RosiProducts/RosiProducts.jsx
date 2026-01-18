import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Link } from 'react-router-dom';
import styles from './RosiProducts.module.css';
import Rosi from '../assets/Rosi.png';

function RosiProducts() {
    return (
        <div>
            <Header />
            <div className={styles.container}>
                <h1>Rosi Products</h1>
                <div className={styles.productsGrid}>
                    <div className={styles.productCard}>
                        <img src={Rosi} alt="Rosi" className={styles.productImage} />
                        <Link to="/accessories">
                            <button className={styles.productButton}>ACCESSORIES</button>
                        </Link>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default RosiProducts;