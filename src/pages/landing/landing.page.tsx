import "./landing.page.css";

import Header from "../../components/header/header.component";
import Splash from "../../components/splash/splash.component";
import About from "../../components/about/about.component";

function LandingPage() {
  return (
    <div className="landing-container">
        <div className="landing-header">
          <Header />
        </div>
      <div className="landing-section">
        <Splash />
      </div>
      <div className="landing-section"></div>
      <About />
    </div>
  );
}

export default LandingPage;
