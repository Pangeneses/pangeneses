import styles from "./scene.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import sceneImg from "../../../assets/project004/project 004-scene.webp";

const skills = [
  {
    title: "Renderer",
    text: "A WebGL renderer with shadow mapping and filmic tone mapping, drawing onto a transparent canvas layered over a background image.",
  },
  {
    title: "Lighting",
    text: "Lights are described as data and built by the scene factory. A directional light casts shadows from the pieces across the board.",
  },
  {
    title: "Board & Tiles",
    text: "The board frame and each of its 64 tiles are separate models, each tile tagged with its square's name, a1 through h8. Tiles glow to show the selected piece, its legal moves, and green or red under the pointer for legal or illegal.",
  },
  {
    title: "Pieces",
    text: "All 32 pieces are placed from the rules engine's board state rather than hand-entered coordinates. Moves animate along an eased arc, knights hop, and captured pieces leave the board as the attacker lands.",
  },
  {
    title: "Camera",
    text: "An orbit camera driven by the mouse: middle-drag to circle and tilt, right-drag to pan, scroll to zoom. The left button is left free for playing.",
  },
  {
    title: "Render Loop",
    text: "The component runs a continuous render loop that advances move animations and camera damping each frame, with the frame time capped so a pause never skips an animation.",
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
          The game is a real 3D scene rendered with Three.js: a board frame, 64 individual tile models and 32 pieces, lit and
          shadowed, inside an Angular component that runs the render loop. Pointing at a tile or a piece is resolved by
          raycasting, so the scene always knows which square is under the mouse.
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