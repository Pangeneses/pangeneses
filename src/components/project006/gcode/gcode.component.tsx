import styles from "./gcode.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import gcodeImg from "../../../assets/project006/project 006-gcode.webp";

const skills = [
  {
    title: "Modal State",
    text: "Motion, plane, units, distance mode, feed mode, offsets and compensation all stay on until something changes them, as they do on the machine.",
  },
  {
    title: "Arcs and Helixes",
    text: "G02 and G03 in all three planes, by centre or by radius, full circles included, with Z moving at the same time for a helix.",
  },
  {
    title: "Subprograms",
    text: "M97, M98 and M99 with repeats, nested one inside another, returning where the control would.",
  },
  {
    title: "Drilling Cycles",
    text: "Drilling, peck, tapping and boring cycles, plus bolt circles, arcs and lines of holes, each worked out into the moves the machine would make.",
  },
  {
    title: "Cutter Compensation",
    text: "G41 and G42 shift the path by the radius of the tool, joining the corners inside and out, with lead in and lead out moves.",
  },
  {
    title: "Offsets and Transforms",
    text: "G54 to G59, G154, G10, G52 and G92, with rotation, scaling and mirroring on top. The machine\u2019s own offset numbers can be typed in, so positions match the real control.",
  },
];

function Gcode() {
  return (
    <div className={styles["gcode-container"]}>
      <div className={styles["gcode-frame"]}>
        <div className="zoomable">
          <img
            className={styles["gcode-img"]}
            src={gcodeImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["gcode-body"]}>
        <Frame />
        <div className={styles["gcode-intro"]}>
          The interpreter reads Haas style G-code the way a control does. Each line changes the state of the machine, and the state decides what the next line means.
        </div>
        <div className={styles["gcode-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["gcode-skill"]}>
              <div className={styles["gcode-skill-title"]}>{skill.title}</div>
              <div className={styles["gcode-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Gcode;
