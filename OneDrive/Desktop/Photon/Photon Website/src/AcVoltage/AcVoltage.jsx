import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import styles from './AcVoltage.module.css';

function AcVoltage() {
    return (
        <div>
            <Header />
            <div className={styles.container}>
                <h1>AC VOLTAGE</h1>
                <p>Details about AC voltage...</p>
            </div>
            <Footer />
        </div>
    );
}

export default AcVoltage;