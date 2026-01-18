import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import ImageSlider from "../Pimga_Slider/Image_slider";
import { Link } from 'react-router-dom';
import styles from "./Home.module.css";
import Eaton from '../assets/Eaton.png';
import Rosi from '../assets/Rosi.png';
import Multitek from '../assets/Multitek.png';
import GIC from '../assets/GIC.png';

function Home() {
    return (
        <div>
            <Header />
            <ImageSlider />

            {/* Hero Text */}
            <div className={styles.homeContainer}>
                <h1 className={styles.title}>Welcome to Photon Website</h1>

                <p className={styles.description}>
                    Foton was established in 2004 as an import and export company specializing
                    in the trade of industrial electrical equipment and automation control
                    equipment. Foton takes it upon itself to provide solutions and technical
                    support to valued customers through the various categories and products of
                    international companies with precise specialization and high reputation.
                </p>

                <Link to="/about">
                    <button className={styles.mainButton}>Read more</button>
                </Link>
            </div>

            {/* PRODUCTS SECTION */}
            <div className={styles.productsSection}>
                <h2 className={styles.productsTitle}>Products</h2>

                <div className={styles.productsGrid}>

                    <div className={styles.productCard}>
                        <img src={Eaton} alt="Eaton" className={styles.productImage} />
                        <Link to="/automation-solutions">
                            <button className={styles.productButton}>
                                Automation solutions, SPS,1/0
                            </button>
                        </Link>
                    </div>

                    <div className={styles.productCard}>
                        <img src={Multitek} alt="Multitek" className={styles.productImage} />
                        <Link to="/active-power">
                            <button className={styles.productButton}>ACTIVE POWER</button>
                        </Link>
                    </div>

                    <div className={styles.productCard}>
                        <img src={GIC} alt="GIC" className={styles.productImage} />
                        <Link to="/alarm-annunciators">
                            <button className={styles.productButton}>ALARM ANNUNCIATORS</button>
                        </Link>
                    </div>

                    <div className={styles.productCard}>
                        <img src={Rosi} alt="Rosi" className={styles.productImage} />
                        <Link to="/accessories">
                            <button className={styles.productButton}>ACCESSORIES</button>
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

export default Home;
