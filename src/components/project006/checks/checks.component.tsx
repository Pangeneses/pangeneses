import styles from "./checks.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import checksImg from "../../../assets/project006/project 006-checks.webp";

const skills = [
  {
    title: "Rapids",
    text: "A G00 that passes through material, at the first line where it happens.",
  },
  {
    title: "Depth",
    text: "A tool that goes in deeper than its flutes are long, so the shank rubs against the wall.",
  },
  {
    title: "Shank and Holder",
    text: "Either one hitting the part, worked out from the tool\u2019s real length and holder.",
  },
  {
    title: "Table",
    text: "A tool that goes through the bottom of the block and into the table underneath it.",
  },
  {
    title: "Codes",
    text: "Anything the interpreter doesn\u2019t know or can\u2019t simulate is listed, instead of being skipped quietly.",
  },
  {
    title: "Straight to the Line",
    text: "Each warning is a link to the move that caused it, even when that\u2019s the third time through a subprogram.",
  },
];

function Checks() {
  return (
    <div className={styles["checks-container"]}>
      <div className={styles["checks-frame"]}>
        <div className="zoomable">
          <img
            className={styles["checks-img"]}
            src={checksImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["checks-body"]}>
        <Frame />
        <div className={styles["checks-intro"]}>
          While you look at the part, the program is cut a second time in the background, only to look for things that would go wrong on a machine.
        </div>
        <div className={styles["checks-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["checks-skill"]}>
              <div className={styles["checks-skill-title"]}>{skill.title}</div>
              <div className={styles["checks-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Checks;
