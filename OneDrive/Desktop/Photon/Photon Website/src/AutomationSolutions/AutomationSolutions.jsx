import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import styles from './AutomationSolutions.module.css';

function AutomationSolutions() {
    return (
        <div>
            <Header />
            <div className={styles.container}>
                <h1>Automation solutions, SPS,1/0</h1>
                <p>Details about automation solutions...</p>
            </div>
            <Footer />
        </div>
    );
}

export default AutomationSolutions;