import styles from "./project004.page.module.css";

import Header from "../../components/project004/header/header.component";
import Splash from "../../components/project004/splash/splash.component";
import About from "../../components/project004/about/about.component";
import Scene from "../../components/project004/scene/scene.component";
import Rules from "../../components/project004/rules/rules.component";
import Interaction from "../../components/project004/interaction/interaction.component";
import Assets from "../../components/project004/assets/assets.component";
import Architecture from "../../components/project004/architecture/architecture.component";
import Roadmap from "../../components/project004/roadmap/roadmap.component";
import Footer from "../../components/project004/footer/footer.component";

function Project004Page() {
  return (
    <div className={styles["project004-container"]}>
      <div className={styles["project004-header"]}>
        <Header />
      </div>
      <div className={styles["project004-section"]}>
        <Splash />
      </div>
      <div className={styles["project004-section"]} id="about">
        <About />
      </div>
      <div className={styles["project004-section"]} id="scene">
        <Scene />
      </div>
      <div className={styles["project004-section"]} id="rules">
        <Rules />
      </div>
      <div className={styles["project004-section"]} id="interaction">
        <Interaction />
      </div>
      <div className={styles["project004-section"]} id="assets">
        <Assets />
      </div>
      <div className={styles["project004-section"]} id="architecture">
        <Architecture />
      </div>
      <div className={styles["project004-section"]} id="roadmap">
        <Roadmap />
      </div>
      <div className={styles["project004-section"]} id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default Project004Page;
