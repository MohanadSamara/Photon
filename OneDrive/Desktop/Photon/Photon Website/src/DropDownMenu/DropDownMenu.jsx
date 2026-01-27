import { useState, useRef, useEffect } from "react";
import styles from "./DropDownMenu.module.css";

function Dropdown({
  tile,
  items,
  onSubSelect,
  onSelect,
  onClose,
  closeOnSelect = true,
  forceClose
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (forceClose > 0) {
      setOpen(false);
    }
  }, [forceClose]);

  useEffect(() => {
    const close = (e) => {
      const subMenu = document.querySelector('[data-submenu="true"]');
      const isInsideDropdown =
        dropdownRef.current && dropdownRef.current.contains(e.target);
      const isInsideSubMenu = subMenu && subMenu.contains(e.target);

      if (!isInsideDropdown && !isInsideSubMenu) {
        setOpen(false);
        if (onClose) onClose();
      }
    };

    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [onClose]);

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      {/* TEXT-ONLY TOGGLE */}
      <button
        className={styles.toggle}
        onClick={() => {
          const newOpen = !open;
          setOpen(newOpen);
          if (onClose) onClose();
        }}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <p>{tile}</p>
        {/* arrow kept for logic safety but hidden via CSS */}
        <span>▼</span>
      </button>

      {open && (
        <ul className={styles.list}>
          {items.map((item) => (
            <li
              key={item.id}
              className={styles.parentItem}
              onClick={
                !item.children
                  ? () => {
                      onSelect && onSelect(item);
                      if (closeOnSelect) setOpen(false);
                    }
                  : undefined
              }
            >
              <div className={styles.parentRow}>
                {item.value}
                {item.children && (
                  <span className={styles.arrow}>▶</span>
                )}
              </div>

              {item.children && (
                <ul className={styles.subList}>
                  {item.children.map((child) => (
                    <li
                      key={child.id}
                      className={styles.subItem}
                      onClick={() => {
                        onSubSelect(item, child);
                      }}
                    >
                      {child.label}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dropdown;
