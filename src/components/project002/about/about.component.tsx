import styles from "./about.component.module.css";

import Frame from "../../widgets/frame/frame.component";
import about from "../../../assets/project002/project 002.webp";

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
          Pangeneses.com is the company and portfolio site for Pangeneses, built
          as a static React and TypeScript app with Vite. It opens on an
          animated title over a full-screen splash, then scrolls through an
          about section, the technology stack and a showcase of projects, each
          of which leads to its own scrolling page like this one.
        </div>

        <div className={styles["about-p"]}>
          The site's look is built from its own pieces: borders drawn by a
          custom WebGL renderer that tessellates SVG paths with true miter joins
          and a metallic gradient, a transparent WebM title animation, and
          animated WebP effects. Every component's styles are scoped with CSS
          Modules, and the whole layout scales with the screen width, so it
          looks the same on a laptop, a 1440p monitor or a display running at
          125% scaling.
        </div>

        <div className={styles["about-p"]}>
          There's no backend. The site is pure static files, built and deployed
          by a script that pulls, builds and syncs it to Pangeneses' own server,
          where nginx serves it behind a Cloudflare Tunnel.
        </div>
      </div>
    </div>
  );
}

export default About;
