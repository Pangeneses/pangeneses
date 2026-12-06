import styles from "./architecture.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import architectureImg from "../../../assets/project004/project 004-architecture.webp";

const skills = [
  {
    title: "Chess Component",
    text: "Owns the canvas and the render loop, and hosts the overlay: the status line, the difficulty button and Restart. Everything else is left to the services.",
  },
  {
    title: "Factory Service",
    text: "Builds the Three.js objects, renderer, lights, cameras and models, from plain configuration, and shares them with the rest of the app as they become ready.",
  },
  {
    title: "Loader Service",
    text: "Describes what's in the scene: the renderer settings, the lights, the camera, the board and every tile and piece, built from the game's own data. It also reloads pieces on restart and loads the queen for a promotion.",
  },
  {
    title: "Controls Service",
    text: "Maps the mouse to the camera and the game: raycasts the square under the pointer and turns a left-click into a click on that square.",
  },
  {
    title: "Board Service",
    text: "The bridge between the scene and the rules. It handles selection and highlighting, animates moves, hands the turn to the computer, and publishes the game's status.",
  },
  {
    title: "Logic Service",
    text: "The rules engine and referee. It imports nothing from Three.js, so the game's rules stay independent of how the game is drawn.",
  },
  {
    title: "Opponent Service",
    text: "The computer player. It copies the position onto its own board, searches for the best move at the chosen difficulty, and returns it for the rules engine to play.",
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
          The app is Angular with standalone components, and its work is split across focused services, each with one job.
          Only the ones that draw the game touch Three.js; the rules engine and the computer opponent never do.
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