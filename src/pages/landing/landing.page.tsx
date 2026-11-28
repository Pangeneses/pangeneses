import "./landing.page.css";

import Header from "../../components/landing/header/header.component";
import Splash from "../../components/landing/splash/splash.component";
import About from "../../components/landing/about/about.component";
import Stack from "../../components/landing/stack/stack.component";
import Projects from "../../components/landing/projects/projects.component";
import Footer from "../../components/landing/footer/footer.component";

function LandingPage() {
  return (
    <div className="landing-container">
      <div className="landing-header">
        <Header />
      </div>
      <div className="landing-section" id="splash">
        <Splash />
      </div>
      <div className="landing-section" id="about">
        <About />
      </div>
      <div className="landing-section" id="stack">
        <Stack />
      </div>
      <div className="landing-section" id="projects">
        <Projects />
      </div>
      <div className="landing-section" id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default LandingPage;
