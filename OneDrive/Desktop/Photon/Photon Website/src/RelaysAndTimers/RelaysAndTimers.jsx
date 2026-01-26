import { useState } from "react";
import styles from "./RelaysAndTimers.module.css";
import Dropdown from "../DropDownMenu/DropDownMenu";

function RelaysAndTimers() {
    const [selectedItem, setSelectedItem] = useState("");

    const items = [
        {
            id: 1,
            value: "Relays",
            children: [
                { id: 11, label: "Measuring Relays" },
                { id: 12, label: "Monitoring Relays" }
            ]
        },
        {
            id: 2,
            value: "Timers",
            children: [
                { id: 21, label: "On-Delay Timers" },
                { id: 22, label: "Off-Delay Timers" },
                { id: 23, label: "MultiFunctional Timers" }
            ]
        }
    ];

    const handleSubItemSelect = (parentItem, childItem) => {
        setSelectedItem(childItem.label);
        console.log("Selected:", parentItem.value, ">", childItem.label);
    };

    return (
        <div className={styles.wrapper}>
            <Dropdown
                tile="Relays & Timers"
                items={items}
                onSubSelect={handleSubItemSelect}
            />

        </div>
    );
}
export default RelaysAndTimers;

