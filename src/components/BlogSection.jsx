import banner from "../assets/images/index/banners/kotlin-1.6.20.png";
import bannerMobile from "../assets/images/index/banners/kotlin-1.6.20-mobile.png";
import styles from "./BlogSection.module.css";

function BlogSection() {
    const news = [
        {
            source: "blog.jetbrains.com",
            title: "Kotlin 1.6.0 is released",
            link: "https://blog.jetbrains.com/kotlin/2021/11/kotlin-1-6-0-is-released/?_gl=1*emv5bs*_gcl_au*MTE0ODA3MDQzNy4xNzcxNjY1OTIx*_ga*OTQ0MDkxMjUyLjE3NzE2NjU5MjE.*_ga_9J976DJZ68*czE3NzE3NTE2MDUkbzQkZzAkdDE3NzE3NTE2MDUkajYwJGwwJGgw",
        },
        {
            source: "blog.jetbrains.com",
            title: "The new AWS SDK for Kotlin with Coroutines support",
            link: "https://blog.jetbrains.com/kotlin/2022/01/the-new-aws-sdk-for-kotlin-with-coroutines-support/?_gl=1*emv5bs*_gcl_au*MTE0ODA3MDQzNy4xNzcxNjY1OTIx*_ga*OTQ0MDkxMjUyLjE3NzE2NjU5MjE.*_ga_9J976DJZ68*czE3NzE3NTE2MDUkbzQkZzAkdDE3NzE3NTE2MDUkajYwJGwwJGgw",
        },
        {
            source: "blog.jetbrains.com",
            title: "Introducing kotlinx.coroutines 1.6.0",
            link: "https://blog.jetbrains.com/kotlin/2021/12/introducing-kotlinx-coroutines-1-6-0/?_gl=1*emv5bs*_gcl_au*MTE0ODA3MDQzNy4xNzcxNjY1OTIx*_ga*OTQ0MDkxMjUyLjE3NzE2NjU5MjE.*_ga_9J976DJZ68*czE3NzE3NTE2MDUkbzQkZzAkdDE3NzE3NTE2MDUkajYwJGwwJGgw",
        },
        {
            source: "blog.jetbrains.com",
            title: "Results of the Kotlin Features Survey 2021",
            link: "https://blog.jetbrains.com/kotlin/2021/12/kotlin-features-survey-2021-results/?_gl=1*dp58rx*_gcl_au*MTE0ODA3MDQzNy4xNzcxNjY1OTIx*_ga*OTQ0MDkxMjUyLjE3NzE2NjU5MjE.*_ga_9J976DJZ68*czE3NzE3NTE2MDUkbzQkZzAkdDE3NzE3NTE2MDUkajYwJGwwJGgw",
        },
    ];

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Latest from Kotlin</h2>

            <a
                className={styles.imageLink}
                href="https://blog.jetbrains.com/kotlin/2022/04/kotlin-1-6-20-released/?_gl=1*7p5wr4*_gcl_au*MTE0ODA3MDQzNy4xNzcxNjY1OTIx*_ga*OTQ0MDkxMjUyLjE3NzE2NjU5MjE.*_ga_9J976DJZ68*czE3NzE3NTE2MDUkbzQkZzAkdDE3NzE3NTE2MDUkajYwJGwwJGgw"
            >
                <picture>
                    <source media="(min-width: 630px)" srcSet={banner} />
                    <img
                        className={styles.image}
                        src={bannerMobile}
                        alt="Kotlin banner"
                    />
                </picture>
            </a>

            <div className={styles.links}>
                {news.map((n) => {
                    return (
                        <BlogsLinks
                            key={n.link}
                            link={n.link}
                            source={n.source}
                            title={n.title}
                        />
                    );
                })}
            </div>

            <div className={styles.blogBtn}>
                <a
                    className="btn secondary"
                    href="https://blog.jetbrains.com/kotlin/?_gl=1*yv3vtv*_gcl_au*MTE0ODA3MDQzNy4xNzcxNjY1OTIx*_ga*OTQ0MDkxMjUyLjE3NzE2NjU5MjE.*_ga_9J976DJZ68*czE3NzE3NTE2MDUkbzQkZzAkdDE3NzE3NTE2MDUkajYwJGwwJGgw"
                    target="_blank"
                    rel="noreferer"
                >
                    Kotlin blog
                </a>
            </div>
        </div>
    );
}

function BlogsLinks({ link, source, title }) {
    return (
        <div className={styles.blogBox}>
            <p className={styles.source}>{source}</p>
            <p className={styles.blog}>
                <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="colorSlide"
                >
                    {title} &#8599;
                </a>
            </p>
        </div>
    );
}

export default BlogSection;
