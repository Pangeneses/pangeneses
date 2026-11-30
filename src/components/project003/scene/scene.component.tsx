import styles from "./scene.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import sceneImg from "../../../assets/project003/project 003-scene.webp";

const skills = [
  {
    title: "Collections",
    text: "Everything in a scene lives in collections, and collections can hold other collections. Each has its own transform, so its members move relative to it, and deleting a collection deletes everything inside.",
  },
  {
    title: "Entities",
    text: "Each object is an entity linked into a collection, and entities can parent other entities. Parts that need their own movement are separate entities parented together, rather than nodes buried inside one model.",
  },
  {
    title: "Importing glTF",
    text: "glTF is the way single entities come in — a skinned character with its animations. Imports are flattened into one entity, and lights and cameras are stripped out, because those belong to the scene graph, not to model files. Model's remained stored in glb on disk in a projects folder.",
  },
  {
    title: "Lights & Cameras",
    text: "Lights and cameras are placed in the world through the editor and stored in the scene graph alongside everything else, not inside imported models.",
  },
  {
    title: "Animation",
    text: "All animation runs inside Scene--separate from PeregrineV (Vulkan). Each frame, the results are uploaded to the renderer in one call, so the renderer only ever draws and never decides what moves.",
  },
  {
    title: "One Geometry Store",
    text: "Every entity's geometry is its own .glb file, vertex animation included, and several entities can share one file as instances. One storage format keeps importing, editing and saving simple.",
  },
];

function Scene() {
  return (
    <div className={styles["scene-container"]}>
      <div className={styles["scene-frame"]}>
        <div className="zoomable">
          <img
            className={styles["scene-img"]}
            src={sceneImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["scene-body"]}>
        <Frame />
        <div className={styles["scene-intro"]}>
          Scene is Iridium's scene graph: the persistent record of everything in a world, from geometry and materials to cameras, lights and animation. It's a module of its own, connected to the renderer through a single one-way link.
        </div>
        <div className={styles["scene-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["scene-skill"]}>
              <div className={styles["scene-skill-title"]}>{skill.title}</div>
              <div className={styles["scene-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Scene;
