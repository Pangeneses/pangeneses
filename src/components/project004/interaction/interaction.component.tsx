import styles from "./interaction.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import interactionImg from "../../../assets/project004/project 004-interaction.webp";

const skills = [
  {
    title: "Tile Picking",
    text: "A raycast from the pointer finds which tile model it's over, every time the mouse moves, and the tile's own name says which square that is.",
  },
  {
    title: "Shared Square Names",
    text: "Tiles are named a1 to h8, and the rules engine takes moves in the same form — e2 to e4 — so a click on the board goes straight into the rules with no translation.",
  },
  {
    title: "Legal Targets",
    text: "The rules engine can list every legal destination for the piece on any square, ready for the board to highlight where a selected piece may go.",
  },
  {
    title: "Camera vs Play",
    text: "Holding Alt hands the mouse to the camera; letting go hands it back to the game, so orbiting the board and moving pieces never fight over the same clicks.",
  },
  {
    title: "One Source of Truth",
    text: "The 3D view never decides what's legal. It asks the rules engine, then shows the result, so the picture and the game can't drift apart.",
  },
  {
    title: "Turns",
    text: "The rules engine refuses moves by the side not on turn, so the board only answers the player whose move it is.",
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
          Playing happens on the board itself. The scene and the rules engine meet at the square names: the 3D view reports which tile the pointer is on, and the rules engine speaks in exactly the same names.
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
