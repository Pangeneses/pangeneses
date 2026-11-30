import styles from "./roadmap.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import roadmapImg from "../../../assets/project003/project 003-roadmap.webp";

const skills = [
  {
    title: "Ray Tracing",
    text: "Hardware ray tracing, starting with ray-traced shadows, alongside moving character skinning onto the GPU.",
  },
  {
    title: "Physically Based Materials",
    text: "The full set of glTF material maps and extensions — metal, roughness, clearcoat, sheen, transmission, iridescence and more — shaded with a physically based model.",
  },
  {
    title: "Lighting & Image",
    text: "Image-based lighting, shadows from point lights, bloom and tone mapping, and anti-aliasing.",
  },
  {
    title: "Shader Graphs",
    text: "Shaders built inside the app from node graphs and compiled at runtime, with hot reload while editing.",
  },
  {
    title: "Project Files",
    text: "Single-file .ir77 projects bundling models, data and the scene database.",
  },
  {
    title: "Simulation",
    text: "Particle systems and finite element methods in Compute, simulated to completion and then rendered — science and real-time graphics in one platform.",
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
          The renderer and the framework are in place. Here's where Iridium goes next.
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
