import { useState, useRef } from "react";
import Dropdown from "../DropDownMenu/DropDownMenu";
import Contactors from "../ContactorsDropdown/Contactors";
import Modal from "../Modal/Modal";
import styles from "./MotorController.module.css";

function MotorController() {
  const [showContactors, setShowContactors] = useState(false);
  const [closeSignal, setCloseSignal] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const containerRef = useRef(null);

  // Modal form state
  const [selectedMiniType, setSelectedMiniType] = useState(null);
  const [miniModels, setMiniModels] = useState({});
  const [coilVoltage, setCoilVoltage] = useState(false);
  const [acChecked, setAcChecked] = useState(false);
  const [dcChecked, setDcChecked] = useState(false);
  const [acVoltage, setAcVoltage] = useState("");
  const [dcVoltage, setDcVoltage] = useState("");
  const [kw, setKw] = useState("");
  const [auxContact, setAuxContact] = useState(false);
  const [no, setNo] = useState("");
  const [nc, setNc] = useState("");
  const [mechanicalInterlock, setMechanicalInterlock] = useState(false);
  const [mechanicalYes, setMechanicalYes] = useState(false);
  const [mechanicalNo, setMechanicalNo] = useState(false);

  const items = [
    { id: 1, value: "Contactors" },
    { id: 2, value: "Overload Relays" },
    { id: 3, value: "PLC" },
    { id: 4, value: "Pilot Devices" },
    { id: 5, value: "Motor Starters" },
  ];

  const handleSelect = (item) => {
    if (item.value === "Contactors") {
      setShowContactors(true);
    } else {
      setShowContactors(false);
      setCloseSignal((prev) => prev + 1);
    }
  };

  const handleClose = (type) => {
    if (type === 'open') {
      // Close the main dropdown
      setCloseSignal((prev) => prev + 1);
    } else if (type === 'close') {
      // Keep menus closed when modal closes
      setShowContactors(false);
    } else {
      // Dropdown is closing (onClose event without type param)
      setShowContactors(false);
    }
  };

  const handleContactorClick = (type) => {
    // Open the module and close menus
    setSelectedType(type);
    setModalOpen(true);
    setShowContactors(false);
    setCloseSignal((prev) => prev + 1);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedType(null);
    // Reset form state
    setSelectedMiniType(null);
    setMiniModels({});
    setCoilVoltage(false);
    setAcChecked(false);
    setDcChecked(false);
    setAcVoltage("");
    setDcVoltage("");
    setKw("");
    setAuxContact(false);
    setNo("");
    setNc("");
    setMechanicalInterlock(false);
    setMechanicalYes(false);
    setMechanicalNo(false);
  };

  const toggleModel = (model) => {
    setMiniModels((prev) => ({
      ...prev,
      [model]: !prev[model],
    }));
  };

  // Modal tabs with full content
  const getModalTabs = () => {
    if (!selectedType) return [];
    
    return [
      {
        label: "Select",
        content: (
          <div className={styles.modalGrid}>
            {/* TYPE only for Mini Contactors */}
            {selectedType.label === "Mini Contactors" && (
              <div className={styles.groupBox}>
                <div className={styles.groupTitle}>TYPE</div>
                <div className={styles.modelsGrid}>
                  <label className={styles.modelItem}>
                    <input
                      type="radio"
                      name="miniType"
                      value="DILEM"
                      checked={selectedMiniType === "DILEM"}
                      onChange={(e) => {
                        const value = e.target.value;
                        setSelectedMiniType(value);
                        setMiniModels((prev) => {
                          const copy = { ...prev };
                          delete copy["DILER-13"];
                          delete copy["DILER-31"];
                          delete copy["DILER-22"];
                          delete copy["DILER-40"];
                          delete copy["DILER-04"];
                          return copy;
                        });
                      }}
                    />
                    DILEM
                  </label>
                  <label className={styles.modelItem}>
                    <input
                      type="radio"
                      name="miniType"
                      value="DILER"
                      checked={selectedMiniType === "DILER"}
                      onChange={(e) => {
                        const value = e.target.value;
                        setSelectedMiniType(value);
                        setMiniModels((prev) => {
                          const copy = { ...prev };
                          delete copy["DILEM-01"];
                          delete copy["DILEM-10"];
                          return copy;
                        });
                      }}
                    />
                    DILER
                  </label>
                </div>

                {selectedMiniType === "DILEM" && (
                  <>
                    <div className={styles.subTitle}>DILEM Models</div>
                    <div className={styles.modelsGrid}>
                      {["DILEM-01", "DILEM-10"].map((m) => (
                        <label key={m} className={styles.modelItem}>
                          <input
                            type="checkbox"
                            checked={!!miniModels[m]}
                            onChange={() => toggleModel(m)}
                          />
                          {m}
                        </label>
                      ))}
                    </div>
                  </>
                )}

                {selectedMiniType === "DILER" && (
                  <>
                    <div className={styles.subTitle}>DILER Models</div>
                    <div className={styles.modelsGrid}>
                      {["DILER-13", "DILER-31", "DILER-22", "DILER-40", "DILER-04"].map((m) => (
                        <label key={m} className={styles.modelItem}>
                          <input
                            type="checkbox"
                            checked={!!miniModels[m]}
                            onChange={() => toggleModel(m)}
                          />
                          {m}
                        </label>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* COIL VOLTAGE */}
            <div className={styles.groupBox}>
              <div className={styles.groupTitle}>COIL VOLTAGE</div>
              <div className={styles.chipsRow}>
                <label className={styles.chip}>
                  <input
                    type="checkbox"
                    checked={coilVoltage}
                    onChange={(e) => setCoilVoltage(e.target.checked)}
                  />
                  Coil Voltage
                </label>
                {coilVoltage && (
                  <>
                    <label className={styles.chip}>
                      <input
                        type="checkbox"
                        checked={acChecked}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setAcChecked(checked);
                          if (checked) {
                            setDcChecked(false);
                            setDcVoltage("");
                          } else {
                            setAcVoltage("");
                          }
                        }}
                      />
                      AC
                    </label>
                    <label className={styles.chip}>
                      <input
                        type="checkbox"
                        checked={dcChecked}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setDcChecked(checked);
                          if (checked) {
                            setAcChecked(false);
                            setAcVoltage("");
                          } else {
                            setDcVoltage("");
                          }
                        }}
                      />
                      DC
                    </label>
                  </>
                )}
              </div>
              {coilVoltage && acChecked && (
                <select
                  className={styles.select}
                  value={acVoltage}
                  onChange={(e) => setAcVoltage(e.target.value)}
                >
                  <option value="">Select AC Voltage</option>
                  <option value="12V">12V</option>
                  <option value="24V">24V</option>
                  <option value="48V">48V</option>
                  <option value="110V">110V</option>
                  <option value="230V">230V</option>
                  <option value="380V">380V</option>
                </select>
              )}
              {coilVoltage && dcChecked && (
                <select
                  className={styles.select}
                  value={dcVoltage}
                  onChange={(e) => setDcVoltage(e.target.value)}
                >
                  <option value="">Select DC Voltage</option>
                  <option value="12V">12V</option>
                  <option value="24V">24V</option>
                  <option value="48V">48V</option>
                  <option value="60V">60V</option>
                  <option value="110V">110V</option>
                </select>
              )}
            </div>

            {/* KW / AMPERS */}
            {selectedType.label === "Installation Contactors" ? (
              <div className={styles.groupBox}>
                <div className={styles.groupTitle}>AMPERS</div>
                <div className={styles.chipsRow}>
                  {["25A", "40A", "63A"].map((a) => (
                    <label key={a} className={styles.chip}>
                      <input type="checkbox" /> {a}
                    </label>
                  ))}
                </div>
              </div>
            ) : (
              <div className={styles.groupBox}>
                <div className={styles.groupTitle}>KW</div>
                <input
                  type="text"
                  placeholder="Enter KW"
                  value={kw}
                  onChange={(e) => setKw(e.target.value)}
                  className={styles.input}
                />
              </div>
            )}

            {/* AUX CONTACT */}
            <div className={styles.groupBox}>
              <div className={styles.groupTitle}>AUX CONTACT</div>
              <div className={styles.chipsRow}>
                <label className={styles.chip}>
                  <input
                    type="checkbox"
                    checked={auxContact}
                    onChange={(e) => setAuxContact(e.target.checked)}
                  />
                  Aux Contact
                </label>
                {auxContact && (
                  <>
                    <input
                      type="text"
                      placeholder="NO"
                      value={no}
                      onChange={(e) => setNo(e.target.value)}
                      className={styles.inputSmall}
                    />
                    <input
                      type="text"
                      placeholder="NC"
                      value={nc}
                      onChange={(e) => setNc(e.target.value)}
                      className={styles.inputSmall}
                    />
                  </>
                )}
              </div>
            </div>

            {/* MECHANICAL INTERLOCK */}
            <div className={styles.groupBox}>
              <div className={styles.groupTitle}>MECHANICAL INTERLOCK</div>
              <div className={styles.chipsRow}>
                <label className={styles.chip}>
                  <input
                    type="checkbox"
                    checked={mechanicalInterlock}
                    onChange={(e) => setMechanicalInterlock(e.target.checked)}
                  />
                  Mechanical Interlock
                </label>
                {mechanicalInterlock && (
                  <>
                    <label className={styles.chip}>
                      <input
                        type="checkbox"
                        checked={mechanicalYes}
                        onChange={(e) => setMechanicalYes(e.target.checked)}
                      />
                      Yes
                    </label>
                    <label className={styles.chip}>
                      <input
                        type="checkbox"
                        checked={mechanicalNo}
                        onChange={(e) => setMechanicalNo(e.target.checked)}
                      />
                      No
                    </label>
                  </>
                )}
              </div>
            </div>
          </div>
        ),
      },
    ];
  };

  return (
    <div className={styles.motorController} ref={containerRef}>
      <Dropdown
        tile="Motor Controllers"
        items={items}
        onSelect={handleSelect}
        onClose={handleClose}
        forceClose={closeSignal}
        closeOnSelect={false}
      />

      {showContactors && (
        <div className={styles.subMenu} data-submenu="true">
          <Contactors 
            onModalOpen={handleClose} 
            isSubMenu={true}
            onOpenModule={handleContactorClick}
          />
        </div>
      )}

      {modalOpen && (
        <Modal
          title={selectedType?.label || "Contactors"}
          onClose={closeModal}
          tabs={getModalTabs()}
        />
      )}
    </div>
  );
}

export default MotorController;
