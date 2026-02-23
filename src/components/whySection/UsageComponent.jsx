import { useState } from "react";
import styles from "./UsageComponent.module.css";

import gradleLogo from "../../assets/companies/gradle.svg";
import courseraLogo from "../../assets/companies/coursera.svg";
import atlassianLogo from "../../assets/companies/atlassian.svg";
import springLogo from "../../assets/companies/spring.svg";
import evernoteLogo from "../../assets/companies/evernote.svg";
import cordaLogo from "../../assets/companies/corda.svg";

const usages = [
    {
        name: "Gradle",
        link: "https://blog.gradle.org/kotlin-meets-gradle",
        logo: gradleLogo,
        description:
            "Gradle is introducing Kotlin as a language for writing build scripts",
    },
    {
        name: "Corda",
        link: "https://corda.xyz/",
        logo: cordaLogo,
        description:
            "Corda is an open-source distributed ledger platform, supported by major banks, and built entirely in Kotlin",
    },
    {
        name: "Evernote",
        link: "https://evernote.com/blog/android-state-library",
        logo: evernoteLogo,
        description:
            "Evernote recently integrated Kotlin into their Android client",
    },
    {
        name: "Coursera",
        link: "https://medium.com/coursera-engineering",
        logo: courseraLogo,
        description: "Coursera Android app is partially written in Kotlin",
    },
    {
        name: "Spring",
        link: "https://spring.io/blog/2017/01/04/introducing-kotlin-support-in-spring-framework-5-0",
        logo: springLogo,
        description:
            "Spring makes use of Kotlin's language features to offer more concise APIs",
    },
    {
        name: "Atlassian",
        link: "https://x.com/danlew42/status/809065097339564032",
        logo: atlassianLogo,
        description: "All new code in the Trello Android app is in Kotlin",
    },
];

function UsageBox({ name, logo, description, link }) {
    return (
        <a className={styles.box} href={link} target="_blank">
            <div className={styles.logoRow}>
                <img src={logo} alt={name} className={styles.logo} />
            </div>
            <p className={styles.description}>{description}</p>
        </a>
    );
}

function UsageComponent() {
    const [sorted, setSorted] = useState(false);

    const displayed = sorted
        ? [...usages].sort((a, b) => a.name.localeCompare(b.name))
        : usages;

    return (
        <div className={styles.wrapper}>
            <div className={styles.toolbar}>
                <button
                    className={styles.sortBtn}
                    onClick={() => setSorted((s) => !s)}
                >
                    {sorted ? "Sort: A–Z" : "Sort: Default"}
                </button>
            </div>
            <div className={styles.grid}>
                {displayed.map((item) => (
                    <UsageBox key={item.name} {...item} />
                ))}
            </div>
        </div>
    );
}

export default UsageComponent;
