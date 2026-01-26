import React, { useEffect, useRef, useState } from "react";
import styles from "./Contactors.module.css";
import Modal from "../Modal/Modal";

const contactorTypes = [
  { id: 1, label: "Standard Contactors" },
  { id: 2, label: "Mini Contactors" },
  { id: 3, label: "Installation Contactors" },
];

export default function Contactors({ placeholder = "Contactors", onModalOpen, isSubMenu = false, onOpenModule }) {
  const dropdownRef = useRef(null);

  // dropdown open
  const [open, setOpen] = useState(false);

  // modal open - controlled by parent when onOpenModule is provided
  const modalOpen = false;
  const selectedType = null;

  // Coil Voltage main checkbox
  const [coilVoltage, setCoilVoltage] = useState(false);

  // ✅ AC/DC checkbox + dropdown states
  const [acChecked, setAcChecked] = useState(false);
  const [dcChecked, setDcChecked] = useState(false);

  const [acVoltage, setAcVoltage] = useState("");
  const [dcVoltage, setDcVoltage] = useState("");

  // KW
  const [kw, setKw] = useState("");

  // AUX CONTACT
  const [auxContact, setAuxContact] = useState(false);
  const [no, setNo] = useState("");
  const [nc, setNc] = useState("");

  // Mechanical Interlock
  const [mechanicalInterlock, setMechanicalInterlock] = useState(false);
  const [mechanicalYes, setMechanicalYes] = useState(false);
  const [mechanicalNo, setMechanicalNo] = useState(false);

  // Type for Mini Contactors
  const [selectedMiniType, setSelectedMiniType] = useState(null);

  // ✅ Mini models
  const [miniModels, setMiniModels] = useState({});

  const toggleModel = (model) => {
    setMiniModels((prev) => ({
      ...prev,
      [model]: !prev[model],
    }));
  };

  const openModal = (type) => {
    if (onOpenModule) {
      // Let parent handle opening the module - this will close menus properly
      onOpenModule(type);
    } else {
      // Fallback: open modal locally
      if (isSubMenu) setOpen(false);
      if (onModalOpen) onModalOpen('open');
    }
  };

  const closeModal = () => {
    setCoilVoltage(false);
    setKw("");
    setAuxContact(false);
    setNo("");
    setNc("");
    setMechanicalInterlock(false);
    setMechanicalYes(false);
    setMechanicalNo(false);
    setSelectedMiniType(null);
    setMiniModels({});
    setAcChecked(false);
    setDcChecked(false);
    setAcVoltage("");
    setDcVoltage("");
    if (onModalOpen) onModalOpen('close');
  };

  // close dropdown on outside click
  useEffect(() => {
    if (isSubMenu) return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSubMenu]);

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      {!isSubMenu && (
        <button className={styles.toggle} onClick={() => setOpen((p) => !p)}>
          {placeholder}
        </button>
      )}

      {(open || isSubMenu) && (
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
