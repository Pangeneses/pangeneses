import styles from "./rules.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import rulesImg from "../../../assets/project004/project 004-rules.webp";

const skills = [
  {
    title: "The Board",
    text: "The game is an 8×8 grid where each square holds a piece, just a colour and a type, or nothing. Pieces have no identity of their own; the board is the whole state, filled from the standard starting position written in FEN.",
  },
  {
    title: "Moves from Directions",
    text: "Rooks, bishops and queens slide along direction vectors until something blocks them; knights and kings step once along theirs. Pawns, castling and en passant are the only special cases.",
  },
  {
    title: "Legal Moves",
    text: "Every candidate move is played on the board and kept only if the mover's own king isn't left under attack. That single test covers moving into check, ignoring a check and moving a pinned piece.",
  },
  {
    title: "Special Moves",
    text: "Castling rights are tracked through every move and capture, and a king can't castle out of, through or into check. En passant is offered for exactly one turn after a double pawn step, and pawns promote to a queen on the last rank.",
  },
  {
    title: "Game State",
    text: "After every move the engine reports whether the side to move is in play, in check, checkmated or stalemated, which drives the status line and the computer's turn.",
  },
  {
    title: "The Referee",
    text: "With no graphics inside it, the engine can be tested on its own. The computer opponent searches on its own faster board, but every move it chooses still goes through this engine, so an illegal move can never reach the game.",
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
          Chess Web App's rules engine is plain TypeScript with no Three.js in it at all. It holds the game as an 8×8 board,
          lists the legal moves the 3D view highlights, plays the moves that are made, and reports when the game is over.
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