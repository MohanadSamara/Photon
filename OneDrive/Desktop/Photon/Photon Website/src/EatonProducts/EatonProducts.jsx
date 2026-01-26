import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import styles from "./EatonProducts.module.css";

function EatonProducts() {
  return (
    <div className={styles.container}>
      {/* Header now includes the Eaton products bar when on /eaton-products route */}
      <Header />

      {/* Page content would go here */}

      <Footer />
    </div>
  );
}

export default EatonProducts;
