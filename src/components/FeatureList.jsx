import styles from "./FeatureList.module.css";
import MultiplatformIcon from "../assets/icons/multiplatform.svg?react";
import ServerIcon from "../assets/icons/serverSide.svg?react";
import WebIcon from "../assets/icons/web.svg?react";
import AndroidIcon from "../assets/icons/android.svg?react";

function FeatureList() {
    let boxes = [
        {
            id: 1,
            icon: <MultiplatformIcon />,
            title: "Multiplatform Mobile",
            subtitle:
                "Share the logic of your Android and iOS apps while keeping UX native",
            link: "#",
        },
        {
            id: 2,
            icon: <ServerIcon />,
            title: "Server-side",
            subtitle:
                "Modern development experience with familiar JVM technology",
            link: "#",
        },
        {
            id: 3,
            icon: <WebIcon />,
            title: "Web Frontend",
            subtitle: "Extend your projects to web",
            link: "#",
        },
        {
            id: 4,
            icon: <AndroidIcon />,
            title: "Android",
            subtitle: "Recommended by Google for building Android apps",
            link: "#",
        },
    ];

    return (
        <div className={styles.container}>
            {boxes.map((b) => {
                return (
                    <Box
                        key={b.id}
                        icon={b.icon}
                        title={b.title}
                        text={b.subtitle}
                        link={b.link}
                    />
                );
            })}
        </div>
    );
}

function Box({ icon, title, text, link }) {
    return (
        <a className={styles.box} href={link}>
            {icon}
            <h4>{title}</h4>
            <p>{text}</p>
        </a>
    );
}

export default FeatureList;
