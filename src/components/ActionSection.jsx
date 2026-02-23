import styles from "./ActionSection.module.css";
import { Link } from "react-router-dom";

function ActionSection() {
    return (
        <section className={styles.actionSection}>
            <div className={styles.actionContainer}>
                <p className={styles.actionText}>How about to try?</p>
                <h2 className={styles.actionTitle}>
                    Start using Kotlin today!
                    <br />
                    Build your first app in your favorite IDE
                </h2>
                <div>
                    <Link
                        to="docs/getting-started.html"
                        className={`btn primary ${styles.actionBtn}`}
                    >
                        Get started
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default ActionSection;
