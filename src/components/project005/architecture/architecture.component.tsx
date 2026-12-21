import styles from "./architecture.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import architectureImg from "../../../assets/project005/project 005-architecture.webp";

const skills = [
  {
    title: "Facet Component",
    text: "Owns the canvas, the camera and the render loop. It turns the design into planes, passes them to the shader, and accumulates the passes that sharpen the picture.",
  },
  {
    title: "Side Panels",
    text: "The left panel holds the block, material and measurements, and the right panel holds the cut list. Both edit one shared design and redraw the stone as they change.",
  },
  {
    title: "Design Service",
    text: "Holds the current design and the cut list operations, and handles saving and opening .carats files.",
  },
  {
    title: "Stone Service",
    text: "The geometry: planes, corners, outlines, measurements, light return and the export mesh. It has no drawing code, so the same numbers drive the screen, the score and the files.",
  },
  {
    title: "Import Service",
    text: "Reads GemCad's .asc text and .gem binary formats into Carats cuts.",
  },
  {
    title: "Gem Shader",
    text: "The ray tracer, in GLSL. It receives the facet planes as a uniform array and traces every pixel against them directly, with no triangles involved.",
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
          Carats is an Angular app with standalone components and a few services. The geometry is plain TypeScript, and only the component that draws touches Three.js.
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