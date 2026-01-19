import { useState, useEffect, useRef } from "react";
import styles from "./CircuitBreakersDropdown.module.css";
import Modal from "../Modal/Modal";

function CircuitBreakersDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Sequential steps state
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedPoles, setSelectedPoles] = useState(null);
  const [selectedICU, setSelectedICU] = useState(null);

  // Accessories state
  const [selectedAuxContact, setSelectedAuxContact] = useState(null);
  const [selectedShuntVoltage, setSelectedShuntVoltage] = useState("");
  const [selectedUnderVoltage, setSelectedUnderVoltage] = useState("");
  const [selectedEarthLeakage, setSelectedEarthLeakage] = useState(null);
  const [selectedHandle, setSelectedHandle] = useState(null);

  // MCCB specific state
  const [selectedMounting, setSelectedMounting] = useState(null);
  const [selectedTripUnit, setSelectedTripUnit] = useState(null);
  const [selectedThermalType, setSelectedThermalType] = useState(null);

  // Modals state
  const [shuntTripModalOpen, setShuntTripModalOpen] = useState(false);
  const [underVoltageModalOpen, setUnderVoltageModalOpen] = useState(false);

  const toggle = () => setOpen((prev) => !prev);

  const closeMainModal = () => {
    setOpen(false);

    // Reset all selections when closing
    setCurrentStep(0);
    setSelectedType(null);
    setSelectedRating(null);
    setSelectedPoles(null);
    setSelectedICU(null);
    setSelectedAuxContact(null);
    setSelectedShuntVoltage("");
    setSelectedUnderVoltage("");
    setSelectedEarthLeakage(null);
    setSelectedHandle(null);
    setSelectedMounting(null);
    setSelectedTripUnit(null);
    setSelectedThermalType(null);
  };

  // Options data
  const typeOptions = [
    { id: "mcb", value: "MCB" },
    { id: "mccb", value: "MCCB" },
    { id: "acb", value: "ACB" },
  ];

  const ratingOptions = {
    MCB: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 16, 20, 25, 32, 40, 50, 63],
    MCCB: [
      16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320, 400,
      500, 630, 800, 1000, 1250, 1600,
    ],
    ACB: [800, 1000, 1250, 2000, 2500, 3200, 4000],
  };

  const polesOptions = {
    MCB_MCCB: [1, 2, 3, 4],
    ACB: [3, 4],
  };

  const icuOptions = {
    MCB: ["6KA", "10KA"],
    MCCB: ["18KA", "25KA", "36KA", "70KA"],
    ACB: ["50KA", "65KA", "80KA"],
  };

  const voltageOptions = [
    "24V50HZ",
    "48V50HZ",
    "110V50HZ",
    "220V50HZ",
    "380V50HZ",
    "24V DC",
    "48V DC",
    "110V DC",
  ];

  // Step navigation
  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  const resetToStep = (step) => {
    setCurrentStep(step);

    // Reset all subsequent selections
    if (step === 0) {
      setSelectedType(null);
      setSelectedRating(null);
      setSelectedPoles(null);
      setSelectedICU(null);
      setSelectedAuxContact(null);
      setSelectedShuntVoltage("");
      setSelectedUnderVoltage("");
      setSelectedEarthLeakage(null);
      setSelectedHandle(null);
      setSelectedMounting(null);
      setSelectedTripUnit(null);
      setSelectedThermalType(null);
    } else if (step === 1) {
      setSelectedRating(null);
      setSelectedPoles(null);
      setSelectedICU(null);
      setSelectedAuxContact(null);
      setSelectedShuntVoltage("");
      setSelectedUnderVoltage("");
      setSelectedEarthLeakage(null);
      setSelectedHandle(null);
      setSelectedMounting(null);
      setSelectedTripUnit(null);
      setSelectedThermalType(null);
    } else if (step === 2) {
      setSelectedPoles(null);
      setSelectedICU(null);
      setSelectedAuxContact(null);
      setSelectedShuntVoltage("");
      setSelectedUnderVoltage("");
      setSelectedEarthLeakage(null);
      setSelectedHandle(null);
      setSelectedMounting(null);
      setSelectedTripUnit(null);
      setSelectedThermalType(null);
    } else if (step === 3) {
      setSelectedICU(null);
      setSelectedAuxContact(null);
      setSelectedShuntVoltage("");
      setSelectedUnderVoltage("");
      setSelectedEarthLeakage(null);
      setSelectedHandle(null);
      setSelectedMounting(null);
      setSelectedTripUnit(null);
      setSelectedThermalType(null);
    } else if (step === 4) {
      setSelectedAuxContact(null);
      setSelectedShuntVoltage("");
      setSelectedUnderVoltage("");
      setSelectedEarthLeakage(null);
      setSelectedHandle(null);
      setSelectedMounting(null);
      setSelectedTripUnit(null);
      setSelectedThermalType(null);
    } else if (step === 5) {
      setSelectedShuntVoltage("");
      setSelectedUnderVoltage("");
      setSelectedEarthLeakage(null);
      setSelectedHandle(null);
      setSelectedMounting(null);
      setSelectedTripUnit(null);
      setSelectedThermalType(null);
    }
  };

  // Safeguard: ensure Shunt Trip and Under Voltage are mutually exclusive
  useEffect(() => {
    if (selectedShuntVoltage !== "" && selectedUnderVoltage !== "") {
      // If both are set, clear Under Voltage (prioritize Shunt Trip)
      setSelectedUnderVoltage("");
    }
  }, [selectedShuntVoltage, selectedUnderVoltage]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Render step indicator
  const renderStepIndicator = () => {
    const totalSteps = selectedType === "MCCB" ? 7 : 6;
    return (
      <div className={styles.stepIndicator}>
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className={`${styles.stepDot} ${
              i <= currentStep ? styles.activeStep : ""
            }`}
            onClick={() => {
              if (i < currentStep) resetToStep(i);
            }}
          />
        ))}
      </div>
    );
  };

  // Render dropdown with animation
  const renderDropdown = (
    title,
    options,
    selectedValue,
    onSelect,
    placeholder = "Select..."
  ) => (
    <div className={styles.stepContent}>
      <h3 className={styles.stepTitle}>{title}</h3>
      <div className={styles.dropdownWrapper}>
        <select
          className={styles.select}
          value={selectedValue || ""}
          onChange={(e) => onSelect(e.target.value)}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.id || option} value={option.id || option}>
              {option.value || option}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.buttonGroup}>
        <button className={styles.backBtn} onClick={prevStep} type="button">
          Back
        </button>
        <button
          className={styles.nextBtn}
          onClick={nextStep}
          type="button"
          disabled={!selectedValue}
        >
          Next
        </button>
      </div>
    </div>
  );

  // Render accessories section
  const renderAccessories = () => {
    const accessories = [
      {
        id: "aux",
        label: "Auxiliary Contact",
        hasOptions: true,
        options: ["NO", "NC"],
      },
      { id: "shunt", label: "Shunt Trip", hasVoltage: true },
      { id: "underVoltage", label: "Under Voltage", hasVoltage: true },
    ];

    // Add Earth Leakage and Handle only for MCCB and ACB
    if (selectedType !== "MCB") {
      accessories.push({ id: "earth", label: "Earth Leakage" });
      accessories.push({ id: "handle", label: "Handle" });
    }

    return (
      <div className={styles.accessoriesSection}>
        <h3 className={styles.stepTitle}>Accessories</h3>
        <div className={styles.accessoriesGrid}>
          {accessories.map((accessory) => (
            <div key={accessory.id} className={styles.accessoryCard}>
              <div className={styles.accessoryHeader}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    disabled={
                      (accessory.id === "shunt" && selectedUnderVoltage !== "") ||
                      (accessory.id === "underVoltage" && selectedShuntVoltage !== "")
                    }
                    checked={
                      accessory.id === "aux"
                        ? selectedAuxContact !== null
                        : accessory.id === "shunt"
                        ? selectedShuntVoltage !== ""
                        : accessory.id === "underVoltage"
                        ? selectedUnderVoltage !== ""
                        : accessory.id === "earth"
                        ? selectedEarthLeakage !== null
                        : accessory.id === "handle"
                        ? selectedHandle !== null
                        : false
                    }
                    onChange={(e) => {
                      if (accessory.hasOptions) {
                        if (e.target.checked) {
                          if (accessory.id === "aux") setSelectedAuxContact("NO");
                        } else {
                          if (accessory.id === "aux") setSelectedAuxContact(null);
                        }
                      } else if (accessory.hasVoltage) {
                        if (e.target.checked) {
                          // If trying to check Shunt Trip and Under Voltage is already selected
                          if (accessory.id === "shunt" && selectedUnderVoltage !== "") {
                            // Don't allow checking - already have Under Voltage
                            e.preventDefault();
                            return;
                          }
                          // If trying to check Under Voltage and Shunt Trip is already selected
                          if (accessory.id === "underVoltage" && selectedShuntVoltage !== "") {
                            // Don't allow checking - already have Shunt Trip
                            e.preventDefault();
                            return;
                          }
                        } else {
                          // When unchecking, clear the voltage
                          if (accessory.id === "shunt") {
                            setSelectedShuntVoltage("");
                          } else if (accessory.id === "underVoltage") {
                            setSelectedUnderVoltage("");
                          }
                        }
                      } else {
                        if (accessory.id === "earth") {
                          setSelectedEarthLeakage(e.target.checked ? true : null);
                        } else if (accessory.id === "handle") {
                          setSelectedHandle(e.target.checked ? true : null);
                        }
                      }
                    }}
                  />
                  <span>{accessory.label}</span>
                  {(accessory.id === "shunt" && selectedUnderVoltage !== "") ||
                  (accessory.id === "underVoltage" && selectedShuntVoltage !== "") ? (
                    <span className={styles.disabledNote}>
                      (you can't have Shunt Trip and Under Voltage together)
                    </span>
                  ) : null}
                </label>
              </div>

              {accessory.hasOptions &&
                accessory.id === "aux" &&
                selectedAuxContact !== null && (
                  <div className={styles.accessoryOptions}>
                    <label className={styles.radioOption}>
                      <input
                        type="radio"
                        name="auxContact"
                        checked={selectedAuxContact === "NO"}
                        onChange={() => setSelectedAuxContact("NO")}
                      />
                      <span>NO</span>
                    </label>
                    <label className={styles.radioOption}>
                      <input
                        type="radio"
                        name="auxContact"
                        checked={selectedAuxContact === "NC"}
                        onChange={() => setSelectedAuxContact("NC")}
                      />
                      <span>NC</span>
                    </label>
                  </div>
                )}

              {accessory.hasVoltage &&
                accessory.id === "shunt" &&
                selectedShuntVoltage !== "" && (
                  <div className={styles.selectedVoltage}>
                    Selected: {selectedShuntVoltage}
                  </div>
                )}

              {accessory.hasVoltage &&
                accessory.id === "underVoltage" &&
                selectedUnderVoltage !== "" && (
                  <div className={styles.selectedVoltage}>
                    Selected: {selectedUnderVoltage}
                  </div>
                )}

              {accessory.hasVoltage && (
                <>
                  {(accessory.id === "shunt"
                    ? selectedShuntVoltage !== ""
                    : selectedUnderVoltage !== "") ? (
                    <button
                      className={styles.changeBtn}
                      onClick={() => {
                        if (accessory.id === "shunt") {
                          setSelectedShuntVoltage("");
                        } else {
                          setSelectedUnderVoltage("");
                        }
                      }}
                      type="button"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      className={styles.selectVoltageBtn}
                      onClick={() => {
                        if (accessory.id === "shunt") {
                          setShuntTripModalOpen(true);
                        } else {
                          setUnderVoltageModalOpen(true);
                        }
                      }}
                      type="button"
                    >
                      Select Voltage
                    </button>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        <div className={styles.buttonGroup}>
          <button className={styles.backBtn} onClick={prevStep} type="button">
            Back
          </button>
          <button className={styles.nextBtn} onClick={nextStep} type="button">
            Next
          </button>
        </div>
      </div>
    );
  };

  // Render MCCB specific steps
  const renderMCCBSpecific = () => {
    if (selectedType !== "MCCB") return null;

    return (
      <>
        {/* Mounting Step */}
        <div className={`${styles.stepContent} ${styles.fadeIn}`}>
          <h3 className={styles.stepTitle}>MOUNTING</h3>
          <div className={styles.optionCards}>
            {["Fixed", "Drawout"].map((option) => (
              <div
                key={option}
                className={`${styles.optionCard} ${
                  selectedMounting === option ? styles.selectedOption : ""
                }`}
                onClick={() => setSelectedMounting(option)}
              >
                {option}
              </div>
            ))}
          </div>
          
        </div>

        {/* Trip Unit Step */}
        <div className={`${styles.stepContent} ${styles.fadeIn}`}>
          <h3 className={styles.stepTitle}>TRIPUNIT</h3>
          <div className={styles.optionCards}>
            {["Thermal - Magnetic", "Electronic"].map((option) => (
              <div
                key={option}
                className={`${styles.optionCard} ${
                  selectedTripUnit === option ? styles.selectedOption : ""
                }`}
                onClick={() => {
                  setSelectedTripUnit(option);
                  if (option !== "Thermal - Magnetic") {
                    setSelectedThermalType(null);
                  }
                }}
              >
                {option}
              </div>
            ))}
          </div>

          {selectedTripUnit === "Thermal - Magnetic" && (
            <div className={styles.subOptions}>
              <h4 className={styles.subTitle}>Type</h4>
              <div className={styles.optionCards}>
                {["Adjustable", "Fixed"].map((option) => (
                  <div
                    key={option}
                    className={`${styles.subOptionCard} ${
                      selectedThermalType === option ? styles.selectedOption : ""
                    }`}
                    onClick={() => setSelectedThermalType(option)}
                  >
                    {option}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={styles.buttonGroup}>
            <button className={styles.backBtn} onClick={prevStep} type="button">
              Back
            </button>
            <button
              className={styles.finishBtn}
              onClick={nextStep}
              type="button"
              disabled={
                !selectedTripUnit ||
                (selectedTripUnit === "Thermal - Magnetic" && !selectedThermalType)
              }
            >
              Next
            </button>
          </div>
        </div>
      </>
    );
  };

  // Render Summary page
  const renderSummary = () => (
    <div className={`${styles.stepContent} ${styles.fadeIn}`}>
      <h3 className={styles.stepTitle}>Summary</h3>
      <div className={styles.summaryCard}>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Type:</span>
          <span className={styles.summaryValue}>{selectedType}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Rating:</span>
          <span className={styles.summaryValue}>{selectedRating}A</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Poles:</span>
          <span className={styles.summaryValue}>{selectedPoles}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>ICU:</span>
          <span className={styles.summaryValue}>{selectedICU}</span>
        </div>

        {selectedAuxContact && (
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Auxiliary Contact:</span>
            <span className={styles.summaryValue}>{selectedAuxContact}</span>
          </div>
        )}

        {selectedShuntVoltage && (
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Shunt Trip:</span>
            <span className={styles.summaryValue}>{selectedShuntVoltage}</span>
          </div>
        )}

        {selectedUnderVoltage && (
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Under Voltage:</span>
            <span className={styles.summaryValue}>{selectedUnderVoltage}</span>
          </div>
        )}

        {selectedEarthLeakage && (
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Earth Leakage:</span>
            <span className={styles.summaryValue}>Yes</span>
          </div>
        )}

        {selectedHandle && (
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Handle:</span>
            <span className={styles.summaryValue}>Yes</span>
          </div>
        )}

        {selectedMounting && (
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Mounting:</span>
            <span className={styles.summaryValue}>{selectedMounting}</span>
          </div>
        )}

        {selectedTripUnit && (
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Trip Unit:</span>
            <span className={styles.summaryValue}>{selectedTripUnit}</span>
          </div>
        )}

        {selectedThermalType && (
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Thermal Type:</span>
            <span className={styles.summaryValue}>{selectedThermalType}</span>
          </div>
        )}
      </div>

      <div className={styles.buttonGroup}>
        <button className={styles.backBtn} onClick={prevStep} type="button">
          Back
        </button>
        <button className={styles.finishBtn} onClick={closeMainModal} type="button">
          Finish
        </button>
      </div>
    </div>
  );

  // Render current step
  const renderCurrentStep = () => {
    // For MCCB: 0=TYPE, 1=RATING, 2=POLES, 3=ICU, 4=ACCESSORIES, 5=MOUNTING, 6=TRIPUNIT, 7=SUMMARY
    // For MCB/ACB: 0=TYPE, 1=RATING, 2=POLES, 3=ICU, 4=ACCESSORIES, 5=SUMMARY
    
    const isMCCB = selectedType === "MCCB";
    const summaryStep = isMCCB ? 7 : 5;
    
    // If we're at the summary step but for MCCB, show the summary
    if (currentStep === summaryStep) {
      return renderSummary();
    }
    
    // If we're beyond accessories for MCCB, show MCCB specific steps
    if (isMCCB && currentStep > 4) {
      return renderMCCBSpecific();
    }
    
    switch (currentStep) {
      case 0:
        return (
          <div className={`${styles.stepContent} ${styles.fadeIn}`}>
            <h3 className={styles.stepTitle}>TYPE</h3>
            <div className={styles.typeGrid}>
              {typeOptions.map((option) => (
                <div
                  key={option.id}
                  className={`${styles.typeCard} ${
                    selectedType === option.value ? styles.selectedType : ""
                  }`}
                  onClick={() => setSelectedType(option.value)}
                >
                  {option.value}
                </div>
              ))}
            </div>
            <div className={styles.buttonGroup}>
              <button
                className={styles.nextBtn}
                onClick={nextStep}
                type="button"
                disabled={!selectedType}
              >
                Next
              </button>
            </div>
          </div>
        );

      case 1:
        return renderDropdown(
          "RATING",
          ratingOptions[selectedType].map((r) => ({ id: r, value: r })),
          selectedRating,
          setSelectedRating,
          "Select Rating..."
        );

      case 2:
        return renderDropdown(
          "POLES",
          (selectedType === "ACB" ? polesOptions.ACB : polesOptions.MCB_MCCB).map(
            (p) => ({
              id: p,
              value: `${p}P`,
            })
          ),
          selectedPoles,
          setSelectedPoles,
          "Select Poles..."
        );

      case 3:
        return renderDropdown(
          "ICU (KA)",
          icuOptions[selectedType].map((i) => ({ id: i, value: i })),
          selectedICU,
          setSelectedICU,
          "Select ICU..."
        );

      case 4:
        return renderAccessories();

      default:
        return null;
    }
  };

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      <button className={styles.toggle} type="button" onClick={toggle}>
        {/* ✅ FIX: wrap title so flex + ellipsis works properly */}
        <span className={styles.toggleTitle}>
          Circuit Breakers & Disconnects
        </span>

        {selectedType && (
          <span className={styles.selectionBadge}>
            {selectedType} {selectedRating && `- ${selectedRating}A`}
          </span>
        )}
      </button>

      {open && (
        <Modal title="Circuit Breakers & Disconnects" onClose={closeMainModal}>
          <div className={styles.modalContainer}>
            {renderStepIndicator()}
            {renderCurrentStep()}
          </div>
        </Modal>
      )}

      {/* Shunt Trip Voltage Modal */}
      {shuntTripModalOpen && (
        <Modal
          title="Select Voltage for Shunt Trip"
          onClose={() => setShuntTripModalOpen(false)}
        >
          <div className={styles.voltageGrid}>
            {voltageOptions.map((v) => (
              <div
                key={v}
                className={`${styles.voltageCard} ${
                  selectedShuntVoltage === v ? styles.selectedVoltage : ""
                }`}
                onClick={() => {
                  setSelectedShuntVoltage(v);
                  setShuntTripModalOpen(false);
                }}
              >
                {v}
              </div>
            ))}
          </div>
        </Modal>
      )}

      {/* Under Voltage Modal */}
      {underVoltageModalOpen && (
        <Modal
          title="Select Voltage for Under Voltage"
          onClose={() => setUnderVoltageModalOpen(false)}
        >
          <div className={styles.voltageGrid}>
            {voltageOptions.map((v) => (
              <div
                key={v}
                className={`${styles.voltageCard} ${
                  selectedUnderVoltage === v ? styles.selectedVoltage : ""
                }`}
                onClick={() => {
                  setSelectedUnderVoltage(v);
                  setUnderVoltageModalOpen(false);
                }}
              >
                {v}
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

export default CircuitBreakersDropdown;
