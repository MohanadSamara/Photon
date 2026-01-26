// Modal.jsx
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./Modal.module.css";

export default function Modal({ title, onClose, tabs = [], items = [], children }) {
  const [activeTab, setActiveTab] = useState(tabs?.[0]?.label || "Select");

  // lock background scroll while modal open + compute header height
  useEffect(() => {
    // lock scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // compute header height (tries common selectors)
    const headerEl =
      document.querySelector("header") ||
      document.querySelector(".header") ||
      document.querySelector("[data-site-header]");

    const headerHeight = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) : 0;
    // set CSS variable used by Modal.module.css
    document.documentElement.style.setProperty("--site-header-height", `${headerHeight}px`);

    // cleanup
    return () => {
      document.body.style.overflow = originalOverflow;
      // optional: don't remove the CSS var in case other code reads it
      // document.documentElement.style.removeProperty("--site-header-height");
    };
  }, []);

  // close helper
  const handleOverlayClick = () => {
    onClose?.();
  };

  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  const activeTabObj = tabs.find((t) => t.label === activeTab);

  return createPortal(
    <div className={styles.overlay} onClick={handleOverlayClick} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={stopPropagation}>
        <div className={styles.modalHeader}>
          <h3 className={styles.modalTitle}>{title}</h3>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
            style={{ background: '#f3f4f6', color: '#111827' }}
          >
            ×
          </button>
        </div>

        {tabs.length > 0 && (
          <div className={styles.tabs}>
            {tabs.map((tab) => (
              <button
                key={tab.label}
                type="button"
                className={`${styles.tabBtn} ${tab.label === activeTab ? styles.activeTab : ""}`}
                onClick={() => setActiveTab(tab.label)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className={styles.modalBody}>
          {/* enforce modal-level color safety — children may include third-party styles */}
          <div className={styles.modalContent}>
            {children}
            {tabs.length > 0 && activeTabObj?.content}
            {tabs.length === 0 && !children && items?.length > 0 && (
              <ul>
                {items.map((it) => (
                  <li key={it.id ?? JSON.stringify(it)}>{it.value ?? it}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
