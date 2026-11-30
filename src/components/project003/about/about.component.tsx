import styles from "./about.component.module.css";

import Frame from "../../widgets/frame/frame.component";
import about from "../../../assets/project003/project 003.webp";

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
          Iridium (<a
            className={styles["about-link"]}
            href="https://github.com/Pangeneses/iridium"
            target="_blank"
            rel="noreferrer"
          >
            github
          </a>) is Pangeneses' own 3D engine and creative platform, a native
          desktop application built from the ground up in C++. It pairs a
          high-performance graphics engine with a modern web-style interface, so
          complex 3D work can be done through clean, familiar tools.
        </div>

        <div className={styles["about-p"]}>
          It's home to a growing set of apps. Aurum is a 3D editor for building
          and arranging scenes, imagined as an alternative to tools like Blender
          and Godot. Fields turns mathematical functions into living 3D
          visualizations, and Compute runs scientific simulations, such as
          modelling atomic orbitals, whose results Fields can then display.
          Projects are saved locally, so everything stays on the user's own
          machine.
        </div>

        <div className={styles["about-p"]}>
          The long-term goal is a single platform for simulation, scientific
          visualization and real-time 3D: particle systems, physics and
          engineering maths rendered as striking images, and eventually
          combining science and gaming in real time and baked physics.
        </div>
      </div>
    </div>
  );
}

export default About;
