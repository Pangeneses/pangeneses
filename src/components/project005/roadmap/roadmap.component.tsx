import styles from "./roadmap.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import roadmapImg from "../../../assets/project005/project 005-roadmap.webp";

const skills = [
  {
    title: "Tilt Scores",
    text: "Light return measured with the stone tilted 10\u00b0 and 20\u00b0 as well as face up, since a stone is rarely seen straight on.",
  },
  {
    title: "Concave Cuts",
    text: "Facets cut with a curved lap, which take a different geometry from flat planes.",
  },
  {
    title: "Desktop App",
    text: "Carats as an installable desktop app, for cutting at the machine without a browser.",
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
          Carats is complete as a studio: design, render, score, print and export. Here's what comes next.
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