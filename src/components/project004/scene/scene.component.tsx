import styles from "./scene.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import sceneImg from "../../../assets/project004/project 004-scene.webp";

const skills = [
  {
    title: "Renderer",
    text: "A WebGL renderer with soft shadows and tone mapping, sized to the screen's pixel density so the board stays sharp on any display.",
  },
  {
    title: "Lighting",
    text: "Lights are configured as data and built by the scene factory, casting shadows from the pieces across the board.",
  },
  {
    title: "Board & Tiles",
    text: "The board frame and each of its 64 tiles are separate models. Every tile carries its square's name — a1 through h8 — so the scene always knows which square is under the pointer.",
  },
  {
    title: "Pieces",
    text: "All 32 pieces stand on their starting squares, placed from the rules engine's board rather than from hand-entered coordinates.",
  },
  {
    title: "Camera",
    text: "An orbit camera lets players circle, tilt and zoom around the board. It unlocks while Alt is held, so ordinary clicks stay free for playing.",
  },
  {
    title: "Render Loop",
    text: "The component drives a continuous render loop, updating controls and drawing each frame for as long as the game is on screen.",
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
          The game is a real 3D scene rendered with Three.js: a board frame, 64 individual tile models and 32 pieces, lit and shadowed, inside an Angular component that runs the render loop.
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
