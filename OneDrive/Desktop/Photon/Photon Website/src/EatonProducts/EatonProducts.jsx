import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Link } from 'react-router-dom';
import styles from './EatonProducts.module.css';
import Eaton from '../assets/Eaton.png';
import Dropdown from '../DropDownMenu/DropDownMenu';
import CircuitBreakersDropdown from '../CircuitBreakersDropdown/CircuitBreakersDropdown';
import Contactors from '../ContactorsDropdown/Contactors';

function EatonProducts() {
  return (
    <div className={styles.container}>
      <Header />

      <div className={styles.productsGrid}>
        {/* ✅ FULL ROW */}
        <div className={`${styles.productCard} ${styles.fullRow}`}>
          <CircuitBreakersDropdown />
        </div>

        <div className={styles.productCard}> <Contactors /> </div>

        <div className={styles.productCard}><Dropdown tile="Industrial Relays" /></div>
        <div className={styles.productCard}><Dropdown tile="Limit Switches" /></div>
        <div className={styles.productCard}><Dropdown tile="Miniature Circuit Breakers" /></div>
        <div className={styles.productCard}><Dropdown tile="Motor Protectors" /></div>
        <div className={styles.productCard}><Dropdown tile="Motor Controllers" /></div>
        <div className={styles.productCard}><Dropdown tile="Motor Starters" /></div>
        <div className={styles.productCard}><Dropdown tile="Overload Relays" /></div>
        <div className={styles.productCard}><Dropdown tile="PLC" /></div>
        <div className={styles.productCard}><Dropdown tile="Pilot Devices" /></div>
        <div className={styles.productCard}><Dropdown tile="Rotary Switches" /></div>
        <div className={styles.productCard}><Dropdown tile="Soft Starters" /></div>
        <div className={styles.productCard}><Dropdown tile="Stacklights" /></div>
      </div>

      <Footer />
    </div>
  );
}

export default EatonProducts;
