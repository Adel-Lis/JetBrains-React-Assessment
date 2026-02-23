import JetbrainsLogo from "../assets/jetbrainsLogo.svg?react";
import styles from "./Footer.module.css";
import {
    FaGithub,
    FaTwitter,
    FaSlack,
    FaRedditAlien,
    FaStackOverflow,
    FaYoutube,
} from "react-icons/fa";

const socialLinks = [
    {
        label: "Github",
        icon: <FaGithub size={19} />,
        href: "https://github.com/jetbrains/kotlin",
    },
    {
        label: "Twitter",
        icon: <FaTwitter size={19} />,
        href: "https://twitter.com/kotlin",
    },
    {
        label: "Slack",
        icon: <FaSlack size={19} />,
        href: "https://slack.kotlinlang.org",
    },
    {
        label: "Reddit",
        icon: <FaRedditAlien size={19} />,
        href: "https://www.reddit.com/r/Kotlin",
    },
    {
        label: "StackOverflow",
        icon: <FaStackOverflow size={19} />,
        href: "https://stackoverflow.com/questions/tagged/kotlin",
    },
    {
        label: "YouTube",
        icon: <FaYoutube size={19} />,
        href: "https://www.youtube.com/channel/UCP7uiEZIqci43m22KDl0sNw",
    },
];

const navLinks = [
    { label: "Contributing to Kotlin", href: "/contribute.html" },
    { label: "Releases", href: "/releases.html" },
    { label: "Press Kit", href: "/foundation/media-guide.html" },
    { label: "Security", href: "/docs/security.html" },
    { label: "Blog", href: "https://blog.jetbrains.com/kotlin/" },
    {
        label: "Issue Tracker",
        href: "https://youtrack.jetbrains.com/issues/KT",
    },
    { label: "Brand assets", href: "/foundation/kotlin-foundation.html" },
    { label: "Careers", href: "https://www.jetbrains.com/careers/" },
];

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.socialModule}>
                <p className={styles.socialTitle}>Stay in touch:</p>
                <div className={styles.socialList}>
                    {socialLinks.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            className={styles.socialIcon}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {s.icon}
                        </a>
                    ))}
                </div>
            </div>

            <a
                href="https://www.jetbrains.com/"
                className={styles.logo}
                target="_blink"
                rel="noreferrer"
            >
                <JetbrainsLogo />
            </a>

            <nav className={styles.navRow}>
                {navLinks.map((link, i) => (
                    <span key={link.label} className={styles.navItem}>
                        {i > 0 && <span className={styles.divider}>|</span>}
                        <a
                            href={link.href}
                            className={`colorSlide ${styles.navLink}`}
                        >
                            {link.label}
                        </a>
                    </span>
                ))}
            </nav>

            <div className={styles.bottomRow}>
                <p className={styles.copyright}>
                    Kotlin™ is protected under the{" "}
                    <a
                        href="https://kotlinfoundation.org/"
                        className={`colorSlide ${styles.copyrightLink}`}
                    >
                        Kotlin Foundation
                    </a>{" "}
                    and licensed under the{" "}
                    <a
                        href="https://github.com/JetBrains/kotlin-web-site/blob/master/LICENSE"
                        className={`colorSlide ${styles.copyrightLink}`}
                    >
                        Apache 2 license
                    </a>
                    .
                </p>
                <p className={styles.supportedBy}>
                    Supported and developed by{" "}
                    <a
                        href="https://www.jetbrains.com/"
                        className={`colorSlide ${styles.copyrightLink}`}
                    >
                        JetBrains
                    </a>
                </p>
            </div>
        </footer>
    );
}

export default Footer;
