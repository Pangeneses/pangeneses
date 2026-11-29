import styles from "./project001.page.module.css";

import Header from "../../components/project001/header/header.component";
import Splash from "../../components/project001/splash/splash.component";
import About from "../../components/project001/about/about.component";
import Articles from "../../components/project001/articles/articles.component";
import Media from "../../components/project001/media/media.component";
import Streaming from "../../components/project001/streaming/streaming.component";
import Shop from "../../components/project001/shop/shop.component";
import Accounts from "../../components/project001/accounts/accounts.component";
import Server from "../../components/project001/server/server.component";
import Footer from "../../components/project001/footer/footer.component";

function Project001Page() {
  return (
    <div className={styles["project001-container"]}>
      <div className={styles["project001-header"]}>
        <Header />
      </div>
      <div className={styles["project001-section"]}>
        <Splash />
      </div>
      <div className={styles["project001-section"]} id="about">
        <About />
      </div>
      <div className={styles["project001-section"]} id="articles">
        <Articles />
      </div>
      <div className={styles["project001-section"]} id="media">
        <Media />
      </div>
      <div className={styles["project001-section"]} id="streaming">
        <Streaming />
      </div>
      <div className={styles["project001-section"]} id="shop">
        <Shop />
      </div>
      <div className={styles["project001-section"]} id="accounts">
        <Accounts />
      </div>
      <div className={styles["project001-section"]} id="server">
        <Server />
      </div>
      <div className={styles["landing-section"]} id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default Project001Page;
