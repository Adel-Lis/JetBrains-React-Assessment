import logoIcon from "../assets/images/apple-touch-icon-72x72.png";
import styles from "./Logo.module.css";

function Logo() {
    return (
        <div className={`${styles.makeList} ${styles.boxSize}`}>
            <a
                href="https://kotlinlang.org/?_gl=1*1vkpgn*_gcl_au*MTE0ODA3MDQzNy4xNzcxNjY1OTIx*_ga*OTQ0MDkxMjUyLjE3NzE2NjU5MjE.*_ga_9J976DJZ68*czE3NzE2NjkyMTIkbzIkZzEkdDE3NzE2NjkyMTQkajU4JGwwJGgw"
                className={`${styles.makeList}`}
            >
                <img
                    className={styles.iconImage}
                    src={logoIcon}
                    alt="Kotlin logo in SVG"
                />
                <span className={styles.logoMain}>Kotlin</span>
            </a>
            <a
                className={styles.versionLink}
                href="https://github.com/JetBrains/kotlin/releases/tag/v1.6.20"
            >
                <span className={styles.version}>v1.6.20</span>
            </a>
        </div>
    );
}

export default Logo;
