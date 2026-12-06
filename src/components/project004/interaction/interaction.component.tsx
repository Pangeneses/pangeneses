import styles from "./interaction.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import interactionImg from "../../../assets/project004/project 004-interaction.webp";

const skills = [
  {
    title: "Picking",
    text: "Every time the mouse moves, a raycast finds the tile or piece under the pointer and climbs to the model that carries a square name. Pointing at a piece counts as pointing at its square.",
  },
  {
    title: "Shared Square Names",
    text: "Tiles and pieces are named a1 to h8, and the rules engine takes moves in the same form, e2 to e4, so a click on the board goes straight into the rules.",
  },
  {
    title: "Highlighting",
    text: "Selecting a piece lights its square amber and every legal destination a faint green. Under the pointer, a square glows bright green if the move is legal and red if it isn't.",
  },
  {
    title: "Camera vs Play",
    text: "Each mouse button has one job: left plays, middle orbits, right pans, and the wheel zooms. A press only counts as a move if it's the left button and the pointer didn't drag.",
  },
  {
    title: "One Source of Truth",
    text: "The 3D view never decides what's legal. It asks the rules engine, then shows the result, so the picture and the game can't drift apart.",
  },
  {
    title: "Turns",
    text: "Only the side on turn can move, and input pauses while a piece is animating. When the player's piece lands, the computer takes its turn, and its move animates through the same path.",
  },
];

function Interaction() {
  return (
    <div className={styles["interaction-container"]}>
      <div className={styles["interaction-frame"]}>
        <div className="zoomable">
          <img
            className={styles["interaction-img"]}
            src={interactionImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["interaction-body"]}>
        <Frame />
        <div className={styles["interaction-intro"]}>
          Playing happens on the board itself. The scene and the rules engine meet at the square names: the 3D view reports
          which square the pointer is on, and the rules engine speaks in exactly the same names.
        </div>
        <div className={styles["interaction-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["interaction-skill"]}>
              <div className={styles["interaction-skill-title"]}>{skill.title}</div>
              <div className={styles["interaction-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Interaction;