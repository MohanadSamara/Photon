// Header.jsx
import { Link } from 'react-router-dom';
import styles from './Header.module.css';
import DropDown from '../DropDownMenu/DropDownMenu';

function Header() {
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
           <DropDown tile="المنتجات" item={[
               { id: 1, value: "Eaton", path: "/eaton-products" },
               { id: 2, value: "Multitek", path: "/multitek-products" },
               { id: 3, value: "GIC", path: "/gic-products" },
               { id: 4, value: "Rosi", path: "/rosi-products" }
           ]} />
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
    </header>
  );
}

export default Header;