import Logo from "./Logo";
import NavLinks from "./NavLinks";
import styles from "./Header.module.css";

function Header() {
    return (
        <div className={styles.header}>
            <Logo />
            <NavLinks />
        </div>
    );
}

export default Header;
