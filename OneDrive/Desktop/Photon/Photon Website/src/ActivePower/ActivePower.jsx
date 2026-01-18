import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import styles from './ActivePower.module.css';

function ActivePower() {
    return (
        <div>
            <Header />
            <div className={styles.container}>
                <h1>ACTIVE POWER</h1>
                <p>Details about active power...</p>
            </div>
            <Footer />
        </div>
    );
}

export default ActivePower;