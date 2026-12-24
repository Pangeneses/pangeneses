import styles from "./project006.page.module.css";

import Header from "../../components/project006/header/header.component";
import Splash from "../../components/project006/splash/splash.component";
import About from "../../components/project006/about/about.component";
import Simulator from "../../components/project006/simulator/simulator.component";
import Gcode from "../../components/project006/gcode/gcode.component";
import Cutting from "../../components/project006/cutting/cutting.component";
import Fiveaxis from "../../components/project006/fiveaxis/fiveaxis.component";
import Checks from "../../components/project006/checks/checks.component";
import Setup from "../../components/project006/setup/setup.component";
import Architecture from "../../components/project006/architecture/architecture.component";
import Roadmap from "../../components/project006/roadmap/roadmap.component";
import Footer from "../../components/project006/footer/footer.component";

function Project006Page() {
  return (
    <div className={styles["project006-container"]}>
      <div className={styles["project006-header"]}>
        <Header />
      </div>
      <div className={styles["project006-section"]}>
        <Splash />
      </div>
      <div className={styles["project006-section"]} id="about">
        <About />
      </div>
      <div className={styles["project006-section"]} id="simulator">
        <Simulator />
      </div>
      <div className={styles["project006-section"]} id="gcode">
        <Gcode />
      </div>
      <div className={styles["project006-section"]} id="cutting">
        <Cutting />
      </div>
      <div className={styles["project006-section"]} id="fiveaxis">
        <Fiveaxis />
      </div>
      <div className={styles["project006-section"]} id="checks">
        <Checks />
      </div>
      <div className={styles["project006-section"]} id="setup">
        <Setup />
      </div>
      <div className={styles["project006-section"]} id="architecture">
        <Architecture />
      </div>
      <div className={styles["project006-section"]} id="roadmap">
        <Roadmap />
      </div>
      <div className={styles["project006-section"]} id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default Project006Page;
