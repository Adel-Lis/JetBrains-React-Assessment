import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import BlogSection from "../components/BlogSection";
import FeatureSection from "../components/whySection/FeatureSection.jsx";
import ActionSection from "../components/ActionSection";
import Footer from "../components/Footer";

function Homepage() {
    return (
        <div>
            <Header />

            <div className="container">
                <HeroSection />
                <BlogSection />
            </div>

            <FeatureSection />
            <ActionSection />

            <Footer />
        </div>
    );
}

export default Homepage;
