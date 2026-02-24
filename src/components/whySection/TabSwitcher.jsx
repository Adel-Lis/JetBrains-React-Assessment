import { useEffect, useRef, useState } from "react";
import styles from "./TabSwitcher.module.css";
import { tabs } from "../../data/code_data.js";

function highlight(code) {
    return code
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/("(?:[^"\\]|\\.)*")/g, '<span style="color:#d14">$1</span>')
        .replace(
            /(\/\/[^\n]*)/g,
            '<span style="color:#999;font-style:italic">$1</span>',
        )
        .replace(
            /\b(data class|object|fun|val|var|const|null|true|false|return|if|else|when|for|while|import|expect|actual)\b/g,
            '<span style="color:#000080;font-weight:600">$1</span>',
        );
}

function TabSwitcher() {
    const [activeIdx, setActiveIdx] = useState(0);
    const tabRefs = useRef([]);
    const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

    useEffect(() => {
        const el = tabRefs.current[activeIdx];
        if (el) {
            setIndicatorStyle({
                left: el.offsetLeft,
                width: el.offsetWidth,
            });
            el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
        }
    }, [activeIdx]);

    return (
        <div className={styles.container}>
            <div className={styles.tabBar}>
                {tabs.map((tab, i) => (
                    <button
                        key={i}
                        ref={(el) => (tabRefs.current[i] = el)}
                        onClick={() => setActiveIdx(i)}
                        className={`${styles.tab}${i === activeIdx ? ` ${styles.active}` : ""}`}
                    >
                        {tab.title}
                    </button>
                ))}

                <span
                    className={styles.indicator}
                    style={{
                        left: indicatorStyle.left,
                        width: indicatorStyle.width,
                    }}
                />
            </div>

            <div className={styles.codeBox}>
                <pre>
                    <code
                        key={activeIdx}
                        className={styles.codeContent}
                        dangerouslySetInnerHTML={{
                            __html: highlight(tabs[activeIdx].code),
                        }}
                    />
                </pre>
            </div>
        </div>
    );
}

export default TabSwitcher;
