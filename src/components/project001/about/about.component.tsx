import styles from "./about.component.module.css";
import Frame from "../../widgets/frame/frame.component";
import about from "../../../assets/project001/project 001.webp";

function About() {
  return (
    <div className={styles["about-container"]}>
      <div className={styles["about-frame"]}>
        <div className="zoomable">
          <img
            className={styles["about-img"]}
            src={about}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["about-body"]}>
        <Frame />
        <div className={styles["about-p"]}>
          House of Red Dragon (<a
            className={styles["about-link"]}
            href="https://houseofreddragon.com"
            target="_blank"
            rel="noreferrer"
          >
            houseofreddragon.com
          </a>) is an Angular web app for
          influencers to host their own content, built for both individual
          creators and teams. It brings everything a creator publishes into one
          self-hosted site: hand-written articles, photo galleries, films, music
          albums, live streams and a shop.
        </div>

        <div className={styles["about-p"]}>
          Creators write and publish from editors built into the site, broadcast
          live to their audience with public chat, and sell products directly
          from their own storefront. Visitors browse freely, share deep links to
          anything they like, and sign in with one account that works across
          every Pangeneses site.
        </div>

        <div className={styles["about-p"]}>
          Underneath, every page is the same kind of document, served by a Node
          backend with its own media storage, a separate sign-in server and a
          self-hosted WebRTC streaming server, all running on Pangeneses’ own
          infrastructure.
        </div>
      </div>
    </div>
  );
}

export default About;
