import React, { useState } from "react";
import styles from "./Modal.module.css";

export default function Modal({ title, onClose, tabs = [], items = [], children }) {
  const [activeTab, setActiveTab] = useState(tabs?.[0]?.label || "Select");

  const activeTabObj = tabs.find((t) => t.label === activeTab);

  return (
    <div
      className={styles.overlay}
      onClick={(e) => {
        // ✅ THIS IS THE MAIN FIX:
        // prevent click from bubbling to parent modal underneath
        e.stopPropagation();
        onClose?.();
      }}
    >
      <div
        className={styles.modal}
        onClick={(e) => {
          // ✅ prevents inside clicks from closing modal
          e.stopPropagation();
        }}
      >
        {/* Header */}
        <div className={styles.modalHeader}>
          <h3>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose} type="button">
            ×
          </button>
        </div>

        {/* Tabs */}
        {tabs.length > 0 && (
          <div className={styles.tabs}>
            {tabs.map((tab) => (
              <button
                key={tab.label}
                type="button"
                className={`${styles.tabBtn} ${
                  tab.label === activeTab ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab(tab.label)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Body */}
        <div className={styles.modalBody}>
          {/* If children exist, render them */}
          {children && <div className={styles.childrenContent}>{children}</div>}

          {/* If tabs exist */}
          {tabs.length > 0 && activeTabObj?.content}

          {/* Fallback old items rendering if you still use items */}
          {tabs.length === 0 && !children && items?.length > 0 && (
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.id}>{item.value}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
