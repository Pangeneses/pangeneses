import styles from "./cutting.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import cuttingImg from "../../../assets/project006/project 006-cutting.webp";

const skills = [
  {
    title: "Tri-Dexel Stock",
    text: "One set of rays has trouble with surfaces that run alongside it. With three, any surface is crossed squarely by at least one set, so walls and floors come out equally sharp.",
  },
  {
    title: "Exact Hits",
    text: "The grid decides how many rays there are, but where a ray meets a surface is calculated, not rounded to a cell. A wall lands where the program put it.",
  },
  {
    title: "Tools as Shapes",
    text: "A tool is a stack of cones and a ball. As each one sweeps along a move, the length of every ray inside it is solved directly.",
  },
  {
    title: "Sharp Edges",
    text: "The surface is rebuilt from the hits and the direction the metal faces at each one. Where faces meet, the point is placed on the true edge, so corners stay crisp and thin blades come to a clean line.",
  },
  {
    title: "Background Worker",
    text: "Cutting runs in a web worker, so the page stays responsive on programs with tens of thousands of lines.",
  },
  {
    title: "Going Back",
    text: "Copies of the block are kept along the way, so stepping backwards picks up from the nearest one instead of starting over.",
  },
];

function Cutting() {
  return (
    <div className={styles["cutting-container"]}>
      <div className={styles["cutting-frame"]}>
        <div className="zoomable">
          <img
            className={styles["cutting-img"]}
            src={cuttingImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["cutting-body"]}>
        <Frame />
        <div className={styles["cutting-intro"]}>
          The block is stored as three sets of rays, one along each axis. Each ray remembers exactly where it enters and leaves the metal, and cutting means taking a length out of it. This is a slice through the finished impeller, with the rays spaced out so they can be seen.
        </div>
        <div className={styles["cutting-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["cutting-skill"]}>
              <div className={styles["cutting-skill-title"]}>{skill.title}</div>
              <div className={styles["cutting-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Cutting;
