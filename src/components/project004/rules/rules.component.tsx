import styles from "./rules.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import rulesImg from "../../../assets/project004/project 004-rules.webp";

const skills = [
  {
    title: "The Board",
    text: "The game is an 8×8 grid of pieces, each just a colour and a type, filled from the standard starting position written in FEN. Where a piece is depends only on its square — never on its name.",
  },
  {
    title: "Moves from Directions",
    text: "Rooks, bishops and queens slide along direction vectors until something blocks them; knights and kings step once along theirs. Pawns, castling and en passant are the only special cases.",
  },
  {
    title: "Legal Moves",
    text: "Every candidate move is tried on the board and kept only if the mover's own king isn't left under attack. That one check handles check, pins and castling through check alike.",
  },
  {
    title: "Special Moves",
    text: "Castling rights are tracked through every move and capture, en passant is offered for exactly one turn after a double pawn step, and pawns promote on the last rank.",
  },
  {
    title: "Game State",
    text: "After every move the engine reports whether the side to move is in play, in check, checkmated or stalemated.",
  },
  {
    title: "Ready for More",
    text: "With no graphics inside it, the engine can be unit-tested on its own, and reused unchanged to power a computer opponent or a server for online play.",
  },
];

function Rules() {
  return (
    <div className={styles["rules-container"]}>
      <div className={styles["rules-frame"]}>
        <div className="zoomable">
          <img
            className={styles["rules-img"]}
            src={rulesImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["rules-body"]}>
        <Frame />
        <div className={styles["rules-intro"]}>
          Chess Web App's rules engine is plain TypeScript with no Three.js in it at all. It holds the game as an 8×8 board and answers one question for the 3D view: is this move legal?
        </div>
        <div className={styles["rules-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["rules-skill"]}>
              <div className={styles["rules-skill-title"]}>{skill.title}</div>
              <div className={styles["rules-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Rules;
