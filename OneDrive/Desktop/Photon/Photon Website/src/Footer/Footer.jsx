// Footer.jsx
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Newsletter Section */}
        <div className={styles.newsletter}>
          <div className={styles.newsletterText}>
            <h3>اشترك في النشرة الإدارية الآن</h3>
            <p>عن أول عن يسمح عن آخر احتياج أو الترويجي الجديدة</p>
          </div>
          <div className={styles.newsletterForm}>
            <input type="email" placeholder="أدخل بريدك الإلكتروني" />
            <button type="submit">اشتراك</button>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className={styles.footerContent}>
          {/* Quick Links */}
          <div className={styles.footerSection}>
            <h4>روابط سريعة</h4>
            <ul>
              <li><a href="#">مسجل الدخول</a></li>
              <li><a href="#">حسابي</a></li>
              <li><a href="#">سلتي</a></li>
              <li><a href="#">المشتريات لدي</a></li>
              <li><a href="#">الطلبات</a></li>
              <li><a href="#">مصروفات</a></li>
              <li><a href="#">سياسة الخصوصية</a></li>
              <li><a href="#">من نحن</a></li>
              <li><a href="#">شركائنا</a></li>
              <li><a href="#">الشروط والأحكام</a></li>
            </ul>
          </div>

          {/* Information Links */}
          <div className={styles.footerSection}>
            <h4>معلومات</h4>
            <ul>
              <li><a href="#">من نحن</a></li>
              <li><a href="#">اتصل بنا</a></li>
              <li><a href="#">الوظائف</a></li>
              <li><a href="#">أخبار التعاون</a></li>
              <li><a href="#">المعرض</a></li>
              <li><a href="#">المشاريع</a></li>
              <li><a href="#">سياسة الخصوصية</a></li>
              <li><a href="#">من نحن</a></li>
              <li><a href="#">شركائنا</a></li>
              <li><a href="#">الشروط والأحكام</a></li>
            </ul>
          </div>

          {/* Company Info */}
          <div className={styles.footerSection}>
            <h4>PIPOTON Import and Export Co.</h4>
            <div className={styles.companyInfo}>
              <p>السجل: 2022-1-11 رقم 48.42461</p>
              <p>الهاتف: 962.76553814</p>
              <p>فاكس: 962.6.4633460</p>
              <p>البريد: sales@pipotony.com</p>
              <p>الموقع:</p>
            </div>
          </div>

          {/* Logo Space - Left Empty as Requested */}
          <div className={styles.logoSection}>
            <div className={styles.logoPlaceholder}>
              {/* Empty logo space */}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          <p>Copyright © 2019 Pipoton . All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;