import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import styles from './AlarmAnnunciators.module.css';

function AlarmAnnunciators() {
    return (
        <div>
            <Header />
            <div className={styles.container}>
                <h1>ALARM ANNUNCIATORS</h1>
                <p>Details about alarm annunciators...</p>
            </div>
            <Footer />
        </div>
    );
}

export default AlarmAnnunciators;