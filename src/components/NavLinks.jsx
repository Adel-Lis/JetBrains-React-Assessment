import { Link } from "react-router-dom";
import styles from "./NavLinks.module.css";

const solutionsLinks = [
    { label: "Multiplatform Mobile", link: "#" },
    { label: "Multiplatform for other platforms", link: "#" },
    { label: "Server-side", link: "#" },
    { label: "Web frontend", link: "#" },
    { label: "Data science", link: "#" },
    { label: "Android", link: "#" },
];

const navLinks = [
    { label: "Solutions", link: "#", dropdown: solutionsLinks },
    { label: "Docs", link: "docs/home.html" },
    { label: "Community", link: "community/" },
    { label: "Teach", link: "education/" },
    { label: "Play", link: "#" },
];

function NavLinks({ isOpen }) {
    return (
        <nav className={`${styles.navGrid} ${isOpen ? styles.navOpen : ""}`}>
            {navLinks.map((l) => (
                <LinkComponent
                    key={l.label}
                    link={l.link}
                    dropdown={l.dropdown}
                >
                    {l.label}
                </LinkComponent>
            ))}
        </nav>
    );
}

function LinkComponent({ children, link, dropdown }) {
    return (
        <div className={styles.linkWrapper}>
            <Link className={styles.links} to={link}>
                {children}
            </Link>
            {dropdown && (
                <div className={styles.dropdown}>
                    {dropdown.map((item) => (
                        <Link
                            key={item.label}
                            className={styles.dropdownLink}
                            to={item.link}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default NavLinks;
