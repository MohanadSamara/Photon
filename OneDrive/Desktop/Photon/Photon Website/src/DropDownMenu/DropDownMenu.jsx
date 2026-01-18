import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import styles from './DropDownMenu.module.css';

function Dropdown({ tile, item = [], multiSelect = false, isOpen = null, onSelect }) {
    const [internalOpen, setInternalOpen] = useState(false);
    const [selection, setSelection] = useState([]);
    const dropdownRef = useRef(null);

    // Use external isOpen if provided, otherwise use internal state
    const open = isOpen !== null ? isOpen : internalOpen;

    const toggle = () => {
        if (isOpen !== null) {
            // If isOpen is controlled externally, don't toggle internally
            return;
        }
        setInternalOpen(!internalOpen);
    };

    function handleClick(item) {
        // For navigation, we use Link, so no need for handleClick
    }

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className={styles.dropdown} ref={dropdownRef}>
            <button className={styles.toggle} tabIndex={0} role="button" onKeyPress={() => toggle(!open)} onClick={toggle}>
                <p>{tile}</p>
                <span>{open ? '▲' : '▼'}</span>
            </button>
            {
                open &&(
                    <ul className={styles.list}>
                        {item.map(item => (
                            <li key={item.id}>
                                {item.path ? (
                                    <Link to={item.path} onClick={() => setInternalOpen(false)}>
                                        <span>{item.value}</span>
                                    </Link>
                                ) : (
                                    <span onClick={() => setInternalOpen(false)}>{item.value}</span>
                                )}
                            </li>
                        ))}
                    </ul>
                )
            }
        </div>
    )
}
export default Dropdown;