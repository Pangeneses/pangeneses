import styles from "./roadmap.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import roadmapImg from "../../../assets/project006/project 006-roadmap.webp";

const skills = [
  {
    title: "The Machine",
    text: "The table and spindle drawn in the scene, with a warning when a tilted part or tool would run into them.",
  },
  {
    title: "More Machines",
    text: "Tables that tilt on A, and machines where the head tilts instead.",
  },
  {
    title: "Macros",
    text: "Variables, sums and loops, for programs that work out their own positions.",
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
          The simulator is complete for milling on 3 to 5 axes. Here’s what could come next.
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
