import styles from "./FeatureSection.module.css";
import multiplatformImage from "../../assets/images/index/multiplatform.svg";
import TabSwitcher from "./TabSwitcher";
import WhyInfoComponent from "./WhyInfoComponent";
import VideoComponent from "./VideoComponent";
import UsageComponent from "./UsageComponent";

function FeatureSection() {
    return (
        <section className={styles.whySection}>
            <div className={styles.whyContainer}>
                <div>
                    <h2 className={styles.whyTitle}>Why Kotlin</h2>

                    <div className={styles.whyParts}>
                        <WhyInfoComponent
                            title={
                                "Modern, concise and safe programming language"
                            }
                            subtitle={
                                "Easy to pick up, so you can create powerful applications immediately."
                            }
                            btnText={"Get started"}
                            btnLink={"docs/getting-started.html"}
                        />
                        <TabSwitcher />
                    </div>

                    <div className={styles.whyParts}>
                        <WhyInfoComponent
                            title={
                                "A productive way to write server‑side applications"
                            }
                            subtitle={
                                "Compatible with the Java ecosystem. Use your favorite JVM frameworks and libraries."
                            }
                            btnText={"Learn more"}
                            btnLink={"lp/server-side/"}
                        />

                        <VideoComponent
                            url={"https://www.youtube.com/embed/8xAH7RU0Y44"}
                        />
                    </div>

                    <div className={styles.whyParts}>
                        <WhyInfoComponent
                            title={
                                "Cross-platform layer for native applications"
                            }
                            subtitle={`Share application logic between web, mobile, and desktop platforms while keeping an experience native to users.\n\nSave time and get the benefit of unlimited access to features specific to these platforms.`}
                            btnText={"Learn about Kotlin Multiplatform"}
                            btnLink={"docs/multiplatform.html"}
                        />

                        <img
                            src={multiplatformImage}
                            alt="An svg image of multiplatform diagram"
                        />
                    </div>

                    <div className={styles.whyParts}>
                        <WhyInfoComponent
                            title={"Big, friendly and helpful community"}
                            subtitle={
                                "Kotlin has great support and many contributors in its fast-growing global community. Enjoy the benefits of a rich ecosystem with a wide range of community libraries. Help is never far away — consult extensive community resources or ask the Kotlin team directly."
                            }
                            btnText={"Join the community"}
                            btnLink={"community/"}
                        />

                        <VideoComponent
                            url={"https://www.youtube.com/embed/JGvk4M0Rfxo"}
                        />
                    </div>
                </div>

                <div className={styles.whiteSpace}>
                    <h2 className={styles.whyTitle}>Kotlin Usage Highlights</h2>
                    <UsageComponent />
                </div>
            </div>
        </section>
    );
}

export default FeatureSection;
