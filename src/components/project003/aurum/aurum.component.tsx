import styles from "./aurum.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import aurumImg from "../../../assets/project003/project 003-aurum.webp";

const skills = [
  {
    title: "Scene Editing",
    text: "Entering Aurum loads the open project's scene automatically. Models are imported into the selected collection, and lights and cameras are placed in the world from the editor itself.",
  },
  {
    title: "Selection",
    text: "Entities are picked straight from the viewport, and the active selection is saved with the scene, so it's still selected when the project is opened again.",
  },
  {
    title: "Edit Mode",
    text: "Selecting an entity shows its geometry for editing: every vertex and edge drawn as a depth-tested overlay on top of the model.",
  },
  {
    title: "Built on the Engine",
    text: "Aurum has no geometry of its own. It edits Iridium's scene graph and models through the engine's interfaces, and the renderer draws the result in the same frame.",
  },
  {
    title: "Leaving Aurum",
    text: "Switching apps hands the engine back cleanly. Moving to Fields clears the scene, and returning to Aurum loads it again.",
  },
  {
    title: "What's Next",
    text: "Framing the camera on a selection, moving geometry with a gizmo and writing it back to the model's file, morph-target rendering, and splitting geometry off into new models.",
  },
];

function Aurum() {
  return (
    <div className={styles["aurum-container"]}>
      <div className={styles["aurum-frame"]}>
        <div className="zoomable">
          <img
            className={styles["aurum-img"]}
            src={aurumImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["aurum-body"]}>
        <Frame />
        <div className={styles["aurum-intro"]}>
          Aurum is Iridium's 3D editor, imagined as an alternative to tools like Blender and Godot. It builds scenes directly in Iridium's scene graph, so what you edit is exactly what the engine renders.
        </div>
        <div className={styles["aurum-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["aurum-skill"]}>
              <div className={styles["aurum-skill-title"]}>{skill.title}</div>
              <div className={styles["aurum-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Aurum;
