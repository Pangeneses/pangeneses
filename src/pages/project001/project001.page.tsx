import "./project001.page.css";

import Header from "../../components/project001/header/header.component";
import Splash from "../../components/project001/splash/splash.component";
import About from "../../components/project001/about/about.component";

function Project001Page() {
  return (
    <div className="project001-container">
      <div className="project001-header">
        <Header />
      </div>
      <div className="project001-section">
        <Splash />
      </div>
      <div className="project001-section">
        <About />
      </div>
    </div>
  );
}

export default Project001Page;
