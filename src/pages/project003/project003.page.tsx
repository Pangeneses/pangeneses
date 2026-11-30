import styles from "./project003.page.module.css";

import Header from "../../components/project003/header/header.component";
import Splash from "../../components/project003/splash/splash.component";
import About from "../../components/project003/about/about.component";
import Vulkan from "../../components/project003/vulkan/vulkan.component";
import Framework from "../../components/project003/framework/framework.component";
import Interface from "../../components/project003/interface/interface.component";
import Scene from "../../components/project003/scene/scene.component";
import Aurum from "../../components/project003/aurum/aurum.component";
import Fields from "../../components/project003/fields/fields.component";
import Compute from "../../components/project003/compute/compute.component";
import Storage from "../../components/project003/storage/storage.component";
import Tooling from "../../components/project003/tooling/tooling.component";
import Roadmap from "../../components/project003/roadmap/roadmap.component";
import Footer from "../../components/project003/footer/footer.component";

function Project001Page() {
  return (
    <div className={styles["project003-container"]}>
      <div className={styles["project003-header"]}>
        <Header />
      </div>
      <div className={styles["project003-section"]}>
        <Splash />
      </div>
      <div className={styles["project003-section"]} id="about">
        <About />
      </div>
      <div className={styles["project003-section"]} id="framework">
        <Framework />
      </div>
      <div className={styles["project003-section"]} id="vulkan">
        <Vulkan />
      </div>
      <div className={styles["project003-section"]} id="interface">
        <Interface />
      </div>
      <div className={styles["project003-section"]} id="scene">
        <Scene />
      </div>
      <div className={styles["project003-section"]} id="aurum">
        <Aurum />
      </div>
      <div className={styles["project003-section"]} id="fields">
        <Fields />
      </div>
      <div className={styles["project003-section"]} id="compute">
        <Compute />
      </div>
      <div className={styles["project003-section"]} id="storage">
        <Storage />
      </div>
      <div className={styles["project003-section"]} id="tooling">
        <Tooling />
      </div>
      <div className={styles["project003-section"]} id="roadmap">
        <Roadmap />
      </div>
      <div className={styles["project003-section"]} id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default Project001Page;
