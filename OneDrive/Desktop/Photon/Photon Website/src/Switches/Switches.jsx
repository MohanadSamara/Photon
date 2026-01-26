import { useState,useEffect } from "react";
import styles from "./Switches.module.css";
import DropDown from "../DropDownMenu/DropDownMenu";

function Switches() {
    const [switchType, setSwitchType] = useState("");

    const items = [
        {id: 1, value: "CAM Switch"},
        {id: 2, value: "Disconnector Switch"},
        {id: 3, value: "ATEX Switch"},
    ];

    const handleSelect = (item) => {
        setSwitchType(item.value);
        console.log("Selected switch type:", item.value);
    };

    return (
        <div className={styles.wrapper}>
            <DropDown
                tile={"Switches"}
                items={items}
                onSelect={handleSelect}
            />
        </div>
    );
}

export default Switches;