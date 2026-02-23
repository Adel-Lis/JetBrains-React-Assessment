import { Link } from "react-router-dom";
import styles from "./HeroSection.module.css";
import JetbrainsLogo from "../assets/jetbrainsLogo.svg?react";
import FeatureList from "./FeatureList";

function HeroSection() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>
                A modern programming language that makes developers happier
            </h1>
            <div className={styles.subsection}>
                <a className="btn primary" href="#">
                    Get Started
                </a>
                <a className="btn secondary" href="#">
                    Why Kotlin
                </a>

                <div className={styles.subtitle}>
                    <JetbrainsLogo width={60} height={60} />
                    <span className={styles.text}>
                        Developed by{" "}
                        <a
                            className="colorSlide"
                            href="https://www.jetbrains.com/?_gl=1*nhfhmy*_gcl_au*MTE0ODA3MDQzNy4xNzcxNjY1OTIx*_ga*OTQ0MDkxMjUyLjE3NzE2NjU5MjE.*_ga_9J976DJZ68*czE3NzE2NzIxNjIkbzMkZzEkdDE3NzE2NzIyNjgkajQ5JGwwJGgw"
                            target="_blank"
                        >
                            JetBrains
                        </a>{" "}
                        & Open-source{" "}
                        <a
                            className="colorSlide"
                            href="https://github.com/JetBrains/kotlin/graphs/contributors"
                            target="_blank"
                        >
                            Contributors
                        </a>
                    </span>
                </div>
            </div>
            <div>
                <FeatureList />
                <div className={styles.featureLinks}>
                    <Link className="colorSlide" to="docs/multiplatform">
                        Multiplatform for Other Platforms
                    </Link>
                    ,{" "}
                    <Link
                        className="colorSlide"
                        to="docs/data-science-overview"
                    >
                        Data Science
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default HeroSection;
