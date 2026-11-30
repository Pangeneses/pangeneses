import styles from "./project002.page.module.css";

import Header from "../../components/project002/header/header.component";
import Splash from "../../components/project002/splash/splash.component";
import About from "../../components/project002/about/about.component";
import Footer from "../../components/project002/footer/footer.component";

function Project001Page() {
  return (
    <div className={styles["project002-container"]}>
      <div className={styles["project002-header"]}>
        <Header />
      </div>
      <div className={styles["project002-section"]}>
        <Splash />
      </div>
      <div className={styles["project002-section"]} id="about">
        <About />
      </div>
      <div className={styles["landing-section"]} id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default Project001Page;
