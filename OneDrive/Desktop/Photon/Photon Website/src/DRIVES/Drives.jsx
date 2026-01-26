import { useState } from "react";
import styles from "./Drives.module.css";
import DropDown from "../DropDownMenu/DropDownMenu";

function Drives() {
  const [drive, setDrive] = useState("");

  const items = [
    { id: 1, value: "Inverter" },
    { id: 2, value: "Soft Starter" }
  ];

  const handleSelect = (item) => {
    setDrive(item.value);
    console.log("Selected drive:", item.value);
  };

  return (
    <div className={styles.wrapper}>
      <DropDown
        tile={"Drive"}
        items={items}
        onSelect={handleSelect}
      />
    </div>
  );
}

export default Drives;
