import { Link } from "react-router-dom";
import styles from "./WhyInfoComponent.module.css";

function WhyInfoComponent({ title, subtitle, btnText, btnLink }) {
    return (
        <div className={styles.whyPartText}>
            <h5 className={styles.partTitle}>{title}</h5>
            <p className={styles.partSubtitle}>{subtitle}</p>
            <div>
                <Link
                    className={`btn secondary ${styles.partBtn}`}
                    to={btnLink}
                >
                    {btnText}
                </Link>
            </div>
        </div>
    );
}

export default WhyInfoComponent;
