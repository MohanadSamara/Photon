# CircuitBreakersDropdown Implementation Plan

## Task 1: Update CircuitBreakersDropdown.jsx
- [x] Convert Type selection from checkbox to dropdown
- [x] Add conditional Rating dropdown based on type selection
- [x] Add POLES dropdown with ACB-specific options (3, 4)
- [x] Add ICU(KA) dropdown with type-specific values
- [x] Add Accessories section with:
  - [x] Rename "Accessories Contact" to "Auxiliary Contact"
  - [x] Add NO/NC options for Auxiliary Contact
  - [x] MCB: Hide Earth Leakage and Handle
  - [x] Shunt Trip & Under Voltage can't both be selected
  - [x] Show voltage modal for Shunt Trip and Under Voltage
- [x] Add MCCB-only steps:
  - [x] MOUNTING (Fixed/Drawout)
  - [x] TRIPUNIT (Thermal-Magnetic/Electronic)
  - [x] If Thermal-Magnetic: show Adjustable/Fixed options

## Task 2: Update CircuitBreakersDropdown.module.css
- [x] Add smooth fade-in animations for each step
- [x] Add slide transitions between steps
- [x] Style the sequential flow layout
- [x] Add responsive design for mobile

## Task 3: Testing
- [x] Verify all dropdowns work correctly
- [x] Verify conditional logic (MCB, MCCB, ACB)
- [x] Verify voltage modals
- [x] Verify MCCB-specific steps
- [x] Test animations and transitions
- [x] Fix Shunt Trip and Under Voltage mutual exclusion

