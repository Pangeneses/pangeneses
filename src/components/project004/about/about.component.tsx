import styles from "./about.component.module.css";

import Frame from "../../widgets/frame/frame.component";
import about from "../../../assets/project004/project 004.webp";

function About() {
  return (
    <div className={styles["about-container"]}>
      <div className={styles["about-frame"]}>
        <div className="zoomable">
          <img
            className={styles["about-img"]}
            src={about}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["about-body"]}>
        <Frame />
        <div className={styles["about-p"]}>
          Chess Web App is a 3D chess game for the browser, built in Angular with Three.js. The board, its 64 tiles and all 32 pieces are modelled in Blender and set in a lit, shadowed 3D scene that players can orbit and zoom around.
        </div>

        <div className={styles["about-p"]}>
          Beneath the 3D view is a complete rules engine: legal moves for every piece, check, checkmate and stalemate, castling, en passant and promotion. It's written in plain TypeScript with no graphics code at all, so the same engine can later drive a computer opponent or online play.
        </div>

        <div className={styles["about-p"]}>
          The scene is built from data rather than placed by hand. A handful of loops lay out the tiles and stand each piece on its square from the board state, so the 3D view always matches the game the rules engine is tracking.
        </div>
      </div>
    </div>
  );
}

export default About;
