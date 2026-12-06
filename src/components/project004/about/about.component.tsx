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
          Chess Web App (
          <a
            className={styles["about-link"]}
            href="https://chess.pangeneses.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            chess.pangeneses.com
          </a>
          ) is a 3D chess game for the browser, built in Angular with Three.js.
          The board, its 64 tiles and all 32 pieces were modelled in Blender and
          sit in a lit, shadowed scene. Players move pieces with the left mouse
          button, orbit with the middle button, pan with the right and zoom with
          the scroll wheel.
        </div>

        <div className={styles["about-p"]}>
          Underneath is a complete rules engine written in plain TypeScript,
          with no graphics code at all. It covers legal moves for every piece,
          check, checkmate and stalemate, castling, en passant and promotion.
          The scene is built from that game state rather than placed by hand:
          loops lay out the tiles and stand each piece on its square, so the 3D
          view always matches the game the engine is tracking.
        </div>

        <div className={styles["about-p"]}>
          The computer opponent is a hand-written minimax search with alpha-beta
          pruning. It runs on its own copy of the board, making and unmaking
          moves, and tries captures first so it can rule out weak lines early.
          There are three difficulty levels, looking 2, 4 or 6 turns ahead, and
          when several moves score equally it picks one at random, so no two
          games play out the same.
        </div>
      </div>
    </div>
  );
}

export default About;
