import { useEffect, useRef, useState } from "react";
import styles from "./Modal.module.css";

function Modal({ title, items = [], tabs = [], onClose }) {
  const modalRef = useRef(null);

  // ✅ if tabs exist, use tabs UI
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    function handleClickOutside(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  // ✅ Determine mode
  const hasTabs = Array.isArray(tabs) && tabs.length > 0;
  const hasItems = Array.isArray(items) && items.length > 0;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} ref={modalRef}>
        <div className={styles.modalHeader}>
          <h3>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        {/* ✅ Tabs (for Contactors) */}
        {hasTabs && (
          <div className={styles.tabs}>
            {tabs.map((tab, index) => (
              <button
                key={index}
                type="button"
                className={`${styles.tabBtn} ${
                  activeTab === index ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab(index)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* ✅ Modal body */}
        <div className={styles.modalBody}>
          {/* ✅ Contactors Mode */}
          {hasTabs && <div>{tabs[activeTab]?.content}</div>}

          {/* ✅ CircuitBreakers Mode (your existing functionality) */}
          {!hasTabs && hasItems && (
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.id}>
                  <span>{item.value}</span>
                </li>
              ))}
            </ul>
          )}

          {/* fallback */}
          {!hasTabs && !hasItems && (
            <div style={{ padding: 10, color: "#6b7280" }}>
              No content
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Modal;
