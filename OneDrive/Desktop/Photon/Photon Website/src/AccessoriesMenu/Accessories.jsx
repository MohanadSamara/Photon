import { useState,useEffect } from "react";
import styles from "./Accessories.module.css";
import DropDown from "../DropDownMenu/DropDownMenu";

function Accessories() {
    const [accessory, setAccessory] = useState("");
    const items = [
        { id: 1, value: "Accessories1" },
        { id: 2, value: "Accessories2" }
    ];
    const handleSelect = (item) => {
        setAccessory(item.value);
        console.log("Selected accessory:", item.value);
    };

    return (
        <div className={styles.wrapper}>
            <DropDown
                tile={"Accessories"}
                items={items}
                onSelect={handleSelect}
            />
        </div>
    );
}
export default Accessories;