import styles from "./roadmap.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import roadmapImg from "../../../assets/project004/project 004-roadmap.webp";

const skills = [
  {
    title: "Moving Pieces",
    text: "Moving a piece's model when the rules accept a move, lifting it off the board and setting it down on its new square.",
  },
  {
    title: "Captures & Special Moves",
    text: "Removing captured pieces, moving the rook when castling, and swapping in a queen on promotion, all in the 3D view.",
  },
  {
    title: "Highlighting",
    text: "Showing a selected piece's legal squares on the board, using the moves the rules engine already provides.",
  },
  {
    title: "Faster Loading",
    text: "Loading each model once and cloning it for every piece that uses it, rather than loading the same file many times.",
  },
  {
    title: "Computer Opponent",
    text: "An AI player built on the rules engine, which can search moves on its own without any graphics.",
  },
  {
    title: "Online Play",
    text: "Running the same rules engine on a server, so two players can face each other from anywhere.",
  },
];

function Roadmap() {
  return (
    <div className={styles["roadmap-container"]}>
      <div className={styles["roadmap-frame"]}>
        <div className="zoomable">
          <img
            className={styles["roadmap-img"]}
            src={roadmapImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["roadmap-body"]}>
        <Frame />
        <div className={styles["roadmap-intro"]}>
          The board, the pieces and the rules are in place. Here's what comes next.
        </div>
        <div className={styles["roadmap-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["roadmap-skill"]}>
              <div className={styles["roadmap-skill-title"]}>{skill.title}</div>
              <div className={styles["roadmap-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Roadmap;
