import styles from "./roadmap.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import roadmapImg from "../../../assets/project004/project 004-roadmap.webp";

const skills = [
  {
    title: "Thinking Off-Screen",
    text: "Moving the computer's search into a Web Worker, so the board keeps animating and responding while the opponent decides its move.",
  },
  {
    title: "A Stronger Opponent",
    text: "Scoring positions as well as material, rewarding central pieces, development and a safe king, and adding a time limit that searches deeper whenever there's time to spare.",
  },
  {
    title: "Play as Black",
    text: "Letting the player choose a side, with the camera turning to face the board from Black's end.",
  },
  {
    title: "Move History",
    text: "A move list in standard notation and a tray of captured pieces for each side, with undo built on the same record.",
  },
  {
    title: "Faster Loading",
    text: "Loading each piece model once and cloning it for every piece that uses it, rather than loading the same file many times.",
  },
  {
    title: "Online Play",
    text: "Running the same rules engine on a server as the referee, so two players can face each other from anywhere.",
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
          The game is playable end to end: full rules, animated moves, highlighting and a computer opponent at three
          difficulty levels. Here's what comes next.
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