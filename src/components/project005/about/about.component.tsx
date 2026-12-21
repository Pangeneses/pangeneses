import styles from "./about.component.module.css";

import Frame from "../../widgets/frame/frame.component";
import about from "../../../assets/project005/project 005.webp";
import clip from "../../../assets/project005/project 005.mp4";

function About() {
  return (
    <div className={styles["about-container"]}>
      <div className={styles["about-frame"]}>
        <div className="zoomable">
          <video
            className={styles["about-img"]}
            src={clip}
            poster={about}
            autoPlay
            loop
            muted
            playsInline
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["about-body"]}>
        <Frame />
        <div className={styles["about-p"]}>
          Carats (
          <a
            className={styles["about-link"]}
            href="https://facet.pangeneses.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            facet.pangeneses.com
          </a>
          ) is a gem faceting studio for the browser, built in Angular with
          Three.js. You design a stone the way you'd cut it on a faceting
          machine, one cut at a time, each with an angle, an index list and a
          depth, and the stone updates as you type. It opens GemCad designs,
          saves its own, prints a cutting sheet and exports an STL.
        </div>

        <div className={styles["about-p"]}>
          The design has no mesh. Every cut is a plane, and the stone is
          whatever is left of the block once every plane has cut it. Corners,
          facet outlines, meet points, measurements and volume are all worked
          out exactly from those planes, so the numbers on screen are the
          numbers you cut to.
        </div>

        <div className={styles["about-p"]}>
          The stone is ray traced in a custom GLSL shader. Light enters through
          the same planes, reflects and refracts by the Fresnel equations and
          Snell's law, bounces inside by total internal reflection, and picks
          up colour along the crystal's axes. Dispersion splits it into fire,
          and a light return score and leak map show how much light the design
          sends back to the eye.
        </div>
      </div>
    </div>
  );
}

export default About;
