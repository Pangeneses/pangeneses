import "./landing.page.css";

import Header from "../../components/header/header.component";
import Splash from "../../components/splash/splash.component";
import About from "../../components/about/about.component";
import Stack from "../../components/stack/stack.component";
import Projects from "../../components/projects/projects.component";
import Footer from "../../components/footer/footer.component";

function LandingPage() {
  return (
    <div className="landing-container">
      <div className="landing-header">
        <Header />
      </div>
      <div className="landing-section"  id="splash">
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
