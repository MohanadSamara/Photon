import React, { useEffect, useRef, useState } from "react";
import styles from "./Contactors.module.css";

const contactorTypes = [
  { id: 1, label: "Standard Contactors" },
  { id: 2, label: "Mini Contactors" },
  { id: 3, label: "Installation Contactors" },
];

export default function Contactors({
  placeholder = "Contactors",
  onModalOpen,
  isSubMenu = false,
  onOpenModule,
}) {
  const dropdownRef = useRef(null);
  const [open, setOpen] = useState(false);

  const openModal = (type) => {
    if (onOpenModule) {
      onOpenModule(type);
    } else {
      setOpen(false);
      onModalOpen?.("open");
    }
  };

  // 🔥 SUBMENU MODE — render ONLY menu
  if (isSubMenu) {
    return (
      <div className={styles.menu}>
        {contactorTypes.map((type) => (
          <div
            key={type.id}
            className={styles.menuItem}
            onClick={() => openModal(type)}
          >
            {type.label}
          </div>
        ))}
      </div>
    );
  }

  // 🔥 NORMAL DROPDOWN MODE
  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      <button
        className={styles.toggle}
        onClick={() => setOpen((p) => !p)}
      >
        {placeholder}
      </button>

      {open && (
        <div className={styles.menu}>
          {contactorTypes.map((type) => (
            <div
              key={type.id}
              className={styles.menuItem}
              onClick={() => openModal(type)}
            >
              {type.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
