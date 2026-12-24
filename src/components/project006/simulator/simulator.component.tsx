import styles from "./simulator.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import simulatorImg from "../../../assets/project006/project 006-simulator.webp";

const skills = [
  {
    title: "Program",
    text: "Write G-code, paste it in, or open a .nc file. The line being cut is highlighted, and editing the program cuts the part again.",
  },
  {
    title: "Machine State",
    text: "Position in both program and machine numbers, the tool in the spindle, feed, speed, coolant, offsets and compensation, as the control has them at that line.",
  },
  {
    title: "Tool Table",
    text: "Flat, ball, bull nose, chamfer, drill, tap, lollipop and corner rounding tools, set by their real sizes, with the shank and holder included.",
  },
  {
    title: "Drawn Tools",
    text: "Router bits with a profile of their own are drawn as an SVG. Half the outline is enough, and the app spins it into a cutter.",
  },
  {
    title: "Setup in the Program",
    text: "The stock, the tools and the work offsets are written as comments at the top of the program. A real control skips them, so one file holds the whole job.",
  },
  {
    title: "Written with AI",
    text: "The help page has a prompt to copy that tells an AI which codes to use and how to lay out the program. If the result has warnings, they can be copied back to it to fix.",
  },
];

function Simulator() {
  return (
    <div className={styles["simulator-container"]}>
      <div className={styles["simulator-frame"]}>
        <div className="zoomable">
          <img
            className={styles["simulator-img"]}
            src={simulatorImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["simulator-body"]}>
        <Frame />
        <div className={styles["simulator-intro"]}>
          The program is on the right, the machine is on the left, and the block is in between. Press play and the tool cuts at the feed rates in the program, or go through it one line at a time in either direction.
        </div>
        <div className={styles["simulator-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["simulator-skill"]}>
              <div className={styles["simulator-skill-title"]}>{skill.title}</div>
              <div className={styles["simulator-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Simulator;
