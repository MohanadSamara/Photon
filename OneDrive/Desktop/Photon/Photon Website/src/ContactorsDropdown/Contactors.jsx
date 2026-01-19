import React, { useEffect, useRef, useState } from "react";
import styles from "./Contactors.module.css";
import Modal from "../Modal/Modal";

const contactorTypes = [
  { id: 1, label: "Standard Contactors" },
  { id: 2, label: "Mini Contactors" },
  { id: 3, label: "Installation Contactors" },
];

export default function Contactors({ placeholder = "Contactors" }) {
  const dropdownRef = useRef(null);

  // dropdown open
  const [open, setOpen] = useState(false);

  // modal open
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState(null);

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
    setSelectedType(type);
    setModalOpen(true);
    setOpen(false);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedType(null);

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
  };

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      <button className={styles.toggle} onClick={() => setOpen((p) => !p)}>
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

      {modalOpen && (
        <Modal
          title={selectedType?.label || "Contactors"}
          onClose={closeModal}
          tabs={[
            {
              label: "Select",
              content: (
                <div className={styles.modalGrid}>
                  {/* ✅ TYPE only for Mini Contactors */}
                  {selectedType.label === "Mini Contactors" && (
                    <div className={styles.groupBox}>
                      <div className={styles.groupTitle}>TYPE</div>

                      {/* Main 2 options */}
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
                              // Clear DILER models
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
                              // Clear DILEM models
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

                      {/* ✅ DILEM models */}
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

                      {/* ✅ DILER models */}
                      {selectedMiniType === "DILER" && (
                        <>
                          <div className={styles.subTitle}>DILER Models</div>
                          <div className={styles.modelsGrid}>
                            {[
                              "DILER-13",
                              "DILER-31",
                              "DILER-22",
                              "DILER-40",
                              "DILER-04",
                            ].map((m) => (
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

                  {/* ✅ COIL VOLTAGE */}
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
                      )}

                      {coilVoltage && (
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
                      )}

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
                  </div>

                  {/* ✅ KW / AMPERS */}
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

                  {/* ✅ AUX CONTACT */}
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

                  {/* ✅ MECHANICAL INTERLOCK */}
                  <div className={styles.groupBox}>
                    <div className={styles.groupTitle}>
                      MECHANICAL INTERLOCK
                    </div>

                    <div className={styles.chipsRow}>
                      <label className={styles.chip}>
                        <input
                          type="checkbox"
                          checked={mechanicalInterlock}
                          onChange={(e) =>
                            setMechanicalInterlock(e.target.checked)
                          }
                        />
                        Mechanical Interlock
                      </label>

                      {mechanicalInterlock && (
                        <>
                          <label className={styles.chip}>
                            <input
                              type="checkbox"
                              checked={mechanicalYes}
                              onChange={(e) =>
                                setMechanicalYes(e.target.checked)
                              }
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
          ]}
        />
      )}
    </div>
  );
}
