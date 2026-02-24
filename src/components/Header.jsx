import { useState } from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import styles from "./Header.module.css";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className={styles.header}>
            <Logo />
            <NavLinks isOpen={menuOpen} />
            <button
                className={styles.burgerBtn}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
            >
                <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerLineTop : ""}`} />
                <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerLineMiddle : ""}`} />
                <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerLineBottom : ""}`} />
            </button>
        </div>
    );
}

export default Header;
