import styles from "./project005.page.module.css";

import Header from "../../components/project005/header/header.component";
import Splash from "../../components/project005/splash/splash.component";
import About from "../../components/project005/about/about.component";
import Studio from "../../components/project005/studio/studio.component";
import Geometry from "../../components/project005/geometry/geometry.component";
import Rendering from "../../components/project005/rendering/rendering.component";
import Light from "../../components/project005/light/light.component";
import Files from "../../components/project005/files/files.component";
import Architecture from "../../components/project005/architecture/architecture.component";
import Roadmap from "../../components/project005/roadmap/roadmap.component";
import Footer from "../../components/project005/footer/footer.component";

function Project005Page() {
  return (
    <div className={styles["project005-container"]}>
      <div className={styles["project005-header"]}>
        <Header />
      </div>
      <div className={styles["project005-section"]}>
        <Splash />
      </div>
      <div className={styles["project005-section"]} id="about">
        <About />
      </div>
      <div className={styles["project005-section"]} id="studio">
        <Studio />
      </div>
      <div className={styles["project005-section"]} id="geometry">
        <Geometry />
      </div>
      <div className={styles["project005-section"]} id="rendering">
        <Rendering />
      </div>
      <div className={styles["project005-section"]} id="light">
        <Light />
      </div>
      <div className={styles["project005-section"]} id="files">
        <Files />
      </div>
      <div className={styles["project005-section"]} id="architecture">
        <Architecture />
      </div>
      <div className={styles["project005-section"]} id="roadmap">
        <Roadmap />
      </div>
      <div className={styles["project005-section"]} id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default Project005Page;
