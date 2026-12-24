import styles from "./architecture.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import architectureImg from "../../../assets/project006/project 006-architecture.webp";

const skills = [
  {
    title: "Cam Component",
    text: "Owns the canvas, the camera and the scene. It draws the stock, the tool and the path as they change, and takes the pictures for the setup sheet.",
  },
  {
    title: "Side Panels",
    text: "The machine state is on the left, and the program and player are on the right. Both read from one play service.",
  },
  {
    title: "Play Service",
    text: "Holds the job and where it\u2019s up to. It runs the program, keeps the state after every line, and moves the tool and stock through time.",
  },
  {
    title: "G-code Service",
    text: "Turns text into blocks, blocks into machine state, and state into cuts. Compensation, cycles and subprograms are all settled here.",
  },
  {
    title: "Dexel Grid",
    text: "The block as rays: removing a tool\u2019s sweep, saving and restoring copies, and building the surface to draw.",
  },
  {
    title: "Workers",
    text: "One cuts the stock on screen and the other looks for crashes, so neither holds up the page or the other.",
  },
];

function Architecture() {
  return (
    <div className={styles["architecture-container"]}>
      <div className={styles["architecture-frame"]}>
        <div className="zoomable">
          <img
            className={styles["architecture-img"]}
            src={architectureImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["architecture-body"]}>
        <Frame />
        <div className={styles["architecture-intro"]}>
          An Angular app with standalone components, a few services and two web workers. The interpreter, the stock and the checks are plain TypeScript with no drawing code.
        </div>
        <div className={styles["architecture-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["architecture-skill"]}>
              <div className={styles["architecture-skill-title"]}>{skill.title}</div>
              <div className={styles["architecture-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Architecture;
