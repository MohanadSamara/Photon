// Header.jsx
import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';
import Dropdown from '../DropDownMenu/DropDownMenu';
import CircuitBreakersDropdown from '../CircuitBreakersDropdown/CircuitBreakersDropdown';
import MotorController from '../Motor Controller/Motor Controller';
import Drives from '../DRIVES/Drives';
import Switches from '../Switches/Switches';
import Accessories from '../AccessoriesMenu/Accessories';
import RelaysAndTimers from '../RelaysAndTimers/RelaysAndTimers';

function Header() {
  const location = useLocation();
  const isEatonProductsPage = location.pathname === "/eaton-products";

  const productItems = [
    { id: 1, value: "Eaton", path: "/eaton-products" },
    { id: 2, value: "Multitek", path: "/multitek-products" },
    { id: 3, value: "GIC", path: "/gic-products" },
    { id: 4, value: "Rosi", path: "/rosi-products" }
  ];

  const handleProductSelect = (item) => {
    if (item.path) {
      window.location.href = item.path;
    }
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <i className="fas fa-ship"></i>
          <span>فوتون للاستيراد والتصدير</span>
        </div>

        <div className={styles.navLinks}>
          <Link to="/">الرئيسية</Link>
          <Link to="/about">من نحن</Link>
          <Dropdown
            tile="المنتجات"
            items={productItems}
            onSelect={handleProductSelect}
          />
          <a href="">آخر الأخبار</a>
          <a href="">المعرض</a>
          <a href="">الوظائف</a>
          <a href="">شركائنا</a>
          <a href="">اتصل بنا</a>
        </div>

        <div className={styles.navActions}>
          <div className={styles.searchBox}>
            <textarea placeholder="بحث..."></textarea>
          </div>

          <a href="" className={styles.actionBtn}>
            حسابي

          </a>

          <a href="" className={styles.actionBtn}>
            سلتي
          </a>

          <div className={styles.currency}>العمله :الدينار</div>

          <a href="" className={styles.language}>English</a>


        </div>
      </nav>

      {/* Eaton Products Bar - Only visible on /eaton-products route */}
      {isEatonProductsPage && (
        <div className={styles.productsBar}>
          <div className={styles.productsBarInner}>
            <div className={styles.menuItemWide}>
              <CircuitBreakersDropdown />
            </div>

            <div className={styles.menuItemWide}>
              <MotorController />
            </div>


            <div className={styles.menuItem}>
              <RelaysAndTimers />
            </div>

            <div className={styles.menuItem}>
              <Switches />
            </div>
            <div className={styles.menuItem}>
              <Drives />
            </div>

            <div className={styles.menuItem}>
              <Accessories />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
