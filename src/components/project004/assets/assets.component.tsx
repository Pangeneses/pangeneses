import styles from "./assets.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import assetsImg from "../../../assets/project004/project 004-assets.webp";

const skills = [
  {
    title: "Modelled in Blender",
    text: "The board frame, its 64 tiles and the six piece types in both colours are Blender models, exported as binary glTF files.",
  },
  {
    title: "One Loader",
    text: "A single glTF loader serves every model, with Draco geometry compression and KTX2 texture support set up once, ready for compressed assets whenever they're used.",
  },
  {
    title: "Placed by Loops",
    text: "Two loops replace hand-written placement: one lays out all 64 tiles across the board's grid, the other stands each piece on its square from the board state. Restarting a game reruns the piece loop, and a promoted pawn is swapped for a newly loaded queen.",
  },
  {
    title: "Board Coordinates",
    text: "One function turns a square into a position in the world, file across, rank deep and a height above the board, so tiles and pieces share exactly the same grid.",
  },
  {
    title: "Orientation",
    text: "Pieces that face a direction, like the knights, are turned to face the opponent as they're placed.",
  },
  {
    title: "Shadows & Materials",
    text: "Tiles receive shadows and pieces cast them, set per model as it loads. Each tile also gets its own copy of its materials, so one square can glow without lighting up its neighbours.",
  },
];

function Assets() {
  return (
    <div className={styles["assets-container"]}>
      <div className={styles["assets-frame"]}>
        <div className="zoomable">
          <img
            className={styles["assets-img"]}
            src={assetsImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["assets-body"]}>
        <Frame />
        <div className={styles["assets-intro"]}>
          Every model in the game, the frame, tiles and pieces, was made in Blender and exported as glTF. The scene loads them
          through one shared loader and places them by code.
        </div>
        <div className={styles["assets-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["assets-skill"]}>
              <div className={styles["assets-skill-title"]}>{skill.title}</div>
              <div className={styles["assets-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Assets;