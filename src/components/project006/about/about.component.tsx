import styles from "./about.component.module.css";

import Frame from "../../widgets/frame/frame.component";
import about from "../../../assets/project006/project 006.webp";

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
          CAM (
          <a
            className={styles["about-link"]}
            href="https://cam.pangeneses.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            cam.pangeneses.com
          </a>
          ) is a G-code simulator for the browser, built in Angular with
          Three.js. Paste in a milling program and watch it cut the block, line
          by line, with the machine's state beside it. It runs 3 axis work,
          tilted work, and full 5 axis cutting.
        </div>

        <div className={styles["about-p"]}>
          Commercial CAM packages check their own output. A program written by
          hand, or by an AI, has had nothing check it. This runs it the way a
          control would, and points to the lines that would crash a tool before
          they reach a machine.
        </div>

        <div className={styles["about-p"]}>
          The interpreter, the material removal and the surface it draws are
          all written from scratch. The stock is kept as exact lengths of metal
          along three sets of rays, so a wall lands where the program put it,
          and a thin blade keeps its edge.
        </div>
      </div>
    </div>
  );
}

export default About;
