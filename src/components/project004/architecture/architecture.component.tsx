import styles from "./architecture.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import architectureImg from "../../../assets/project004/project 004-architecture.webp";

const skills = [
  {
    title: "Chess Component",
    text: "One component owns the canvas, starts the render loop and wires the camera controls, and leaves everything else to the services.",
  },
  {
    title: "Factory Service",
    text: "Builds the Three.js objects — renderer, lights, cameras and models — from plain configuration, and shares them with the rest of the app as they become ready.",
  },
  {
    title: "Loader Service",
    text: "Describes what's in the scene: the renderer settings, the lights, the camera, the board and every tile and piece, built from the game's own data.",
  },
  {
    title: "Controls Service",
    text: "Handles pointer input and raycasting, turning mouse movement into the square under the pointer.",
  },
  {
    title: "Logic Service",
    text: "The rules engine. It imports nothing from Three.js, so the game's rules stay independent of how the game is drawn.",
  },
  {
    title: "Routes",
    text: "A landing page leads into the game, so the 3D scene only starts when the player asks for it.",
  },
];

function Architecture() {
  return (
    <div className={styles["architecture-container"]}>
      <div className={styles["architecture-frame"]}>
        <div className="zoomable">
          <img
            className={styles["architecture-img"]}
            src={architectureImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["architecture-body"]}>
        <Frame />
        <div className={styles["architecture-intro"]}>
          The app is Angular with standalone components, and its work is split across a few focused services, each with one job — and only the ones that need Three.js ever touch it.
        </div>
        <div className={styles["architecture-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["architecture-skill"]}>
              <div className={styles["architecture-skill-title"]}>{skill.title}</div>
              <div className={styles["architecture-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Architecture;
