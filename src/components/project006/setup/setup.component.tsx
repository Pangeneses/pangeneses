import styles from "./setup.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import setupImg from "../../../assets/project006/project 006-setup.webp";

const skills = [
  {
    title: "Pictures",
    text: "The finished part at an angle and from the top, front and side, with outlines so that pockets and steps are easy to read.",
  },
  {
    title: "Program Zero",
    text: "Circled on every flat view, since cutting from the wrong zero ruins the part.",
  },
  {
    title: "Tool List",
    text: "Every tool in the order it\u2019s used, with its shape, stickout, deepest cut, speed, feed and time, and a space to write in its measured length.",
  },
  {
    title: "Work Offsets",
    text: "A line for each offset the program uses, to fill in at the machine.",
  },
  {
    title: "Warnings",
    text: "Anything still on the list goes on the sheet as well.",
  },
  {
    title: "No Account",
    text: "Everything runs in the browser. Programs save as ordinary .nc files, and nothing is sent to a server.",
  },
];

function Setup() {
  return (
    <div className={styles["setup-container"]}>
      <div className={styles["setup-frame"]}>
        <div className="zoomable">
          <img
            className={styles["setup-img"]}
            src={setupImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["setup-body"]}>
        <Frame />
        <div className={styles["setup-intro"]}>
          When the program is right, print the sheet that goes to the machine with it.
        </div>
        <div className={styles["setup-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["setup-skill"]}>
              <div className={styles["setup-skill-title"]}>{skill.title}</div>
              <div className={styles["setup-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Setup;
