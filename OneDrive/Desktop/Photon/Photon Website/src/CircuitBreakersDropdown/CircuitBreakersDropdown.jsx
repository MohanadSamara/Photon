import { useState, useEffect, useRef } from "react";
import styles from "./CircuitBreakersDropdown.module.css";
import Modal from '../Modal/Modal';
import Dropdown from '../DropDownMenu/DropDownMenu';

function CircuitBreakersDropdown() {
  const [open, setOpen] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [shuntTripModalOpen, setShuntTripModalOpen] = useState(false);
  const [underVoltageModalOpen, setUnderVoltageModalOpen] = useState(false);
  const panelRef = useRef(null);

  const toggle = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);
  const [selectedThermalType, setSelectedThermalType] = useState(null);
  const [selectedAuxContact, setSelectedAuxContact] = useState(null);

  const handleCheckboxChange = (childId) => {
    setCheckedItems((prev) => ({
      ...prev,
      [childId]: !prev[childId],
    }));
  };

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const circuitBreakersOptions = [
    {
      id: 1,
      value: "Type",
      children: [
        { id: 11, value: "MCB" },
        { id: 12, value: "MCCB" },
        { id: 13, value: "ACB" },
      ],
    },
    {
      id: 2,
      value: "Poles",
      children: [
        { id: 20, value: "1P" },
        { id: 21, value: "2P" },
        { id: 21, value: "3P" },
        { id: 22, value: "4P" },
      ],
    },
    {
      id: 3,
      value: "ICU(KA)",
      children: [
        { id: 31, value: "25" },
        { id: 32, value: "36" },
        { id: 33, value: "50" },
        { id: 34, value: "70" },
        { id: 35, value: "85" },
        { id: 36, value: "150" },
      ],
    },
    {
      id: 4,
      value: "ACC (pending)",
      children: [
        { id: 41, value: "Shunt Trip" },
        { id: 42, value: "Under Voltage" },
        { id: 43, value: "Accessories Contact" },
        { id: 44, value: "Earth Leakage" },
        { id: 45, value: "Handle" },
      ],
    },
    {
      id: 5,
      value: "Mounting",
      children: [
        { id: 51, value: "Fixed" },
        { id: 52, value: "Drawout" },
      ],
    },
    {
      id: 6,
      value: "Tripunit",
      children: [
        { id: 61, value: "Thermal - Magnetic" },
        { id: 62, value: "Electronic" },
      ],
    },
  ];

  return (
    <div className={styles.dropdown}>
      <button className={styles.toggle} type="button" onClick={toggle}>
        <p>Circuit Breakers & Disconnects</p>
        <span>{open ? "▲" : "▼"}</span>
      </button>

      {/* ✅ Overlay centered panel */}
      {open && (
        <div className={styles.overlay} onClick={close}>
          <div
            className={styles.panel}
            ref={panelRef}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.panelHeader}>
              <h3>Circuit Breakers & Disconnects</h3>
              <button className={styles.closeBtn} onClick={close}>
                ✕
              </button>
            </div>

            <div className={styles.grid}>
              {circuitBreakersOptions.map((item) => (
                <div key={item.id} className={styles.group}>
                  <div className={styles.groupTitle}>{item.value}</div>


                  {/* ✅ options row-based */}
                  <div className={styles.optionsRow}>
                    {item.children.map((child) => (
                      <div key={child.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label className={styles.optionChip}>
                          <input
                            type="checkbox"
                            checked={checkedItems[child.id] || false}
                            onChange={() => handleCheckboxChange(child.id)}
                          />
                          <span>{child.value}</span>
                        </label>
                        {checkedItems[child.id] && child.value === "MCB" && <Dropdown tile={"Rating"} item={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 16, 20, 25, 32, 40, 50, 63].map(item => ({ id: item, value: item }))} />}
                        {checkedItems[child.id] && child.value === "MCCB" && <Dropdown tile={"Rating"} item={[16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320, 400, 500, 630, 800, 1000, 1250, 1600].map(item => ({ id: item, value: item }))} />}
                        {checkedItems[child.id] && child.value === "ACB" && <Dropdown tile={"Rating"} item={[800, 1000, 1250, 2000, 2500, 3200, 4000].map(item => ({ id: item, value: item }))} />}
                        {checkedItems[child.id] && child.value === "Thermal - Magnetic" && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                                <label>
                                    <input
                                        type="radio"
                                        name="thermalType"
                                        value="Adjustable"
                                        checked={selectedThermalType === "Adjustable"}
                                        onChange={() => setSelectedThermalType("Adjustable")}
                                    />
                                    Adjustable
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="thermalType"
                                        value="Fixed"
                                        checked={selectedThermalType === "Fixed"}
                                        onChange={() => setSelectedThermalType("Fixed")}
                                    />
                                    Fixed
                                </label>
                            </div>
                        )}
                        {checkedItems[child.id] && child.value === "Accessories Contact" && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                                <label>
                                    <input
                                        type="radio"
                                        name="auxContact"
                                        value="NO"
                                        checked={selectedAuxContact === "NO"}
                                        onChange={() => setSelectedAuxContact("NO")}
                                    />
                                    NO
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="auxContact"
                                        value="NC"
                                        checked={selectedAuxContact === "NC"}
                                        onChange={() => setSelectedAuxContact("NC")}
                                    />
                                    NC
                                </label>
                            </div>
                        )}
                        {checkedItems[child.id] && child.value === "Shunt Trip" && (
                            <button className={styles.selectTypeBtn} onClick={() => setShuntTripModalOpen(true)}>Select Voltage</button>
                        )}
                        {checkedItems[child.id] && child.value === "Under Voltage" && (
                            <button className={styles.selectTypeBtn} onClick={() => setUnderVoltageModalOpen(true)}>Select Voltage</button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {shuntTripModalOpen && (
        <Modal
          title="Select Voltage for Shunt Trip"
          items={["24V50HZ", "48V50HZ", "110V50HZ", "220V50HZ", "380V50HZ", "24V DC", "48V DC", "110V DC"].map(item => ({ id: item, value: item }))}
          onClose={() => setShuntTripModalOpen(false)}
        />
      )}
      {underVoltageModalOpen && (
        <Modal
          title="Select Voltage for Under Voltage"
          items={["24V50HZ", "48V50HZ", "110V50HZ", "220V50HZ", "380V50HZ", "24V DC", "48V DC", "110V DC"].map(item => ({ id: item, value: item }))}
          onClose={() => setUnderVoltageModalOpen(false)}
        />
      )}
    </div>
  );
}

export default CircuitBreakersDropdown;
