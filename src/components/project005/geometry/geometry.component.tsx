import styles from "./geometry.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import geometryImg from "../../../assets/project005/project 005-geometry.webp";

const skills = [
  {
    title: "Facets as Planes",
    text: "A cut's angle and index tooth give a direction, and its depth gives a distance from the centre. Each tooth in the list makes one plane, so a cut with eight teeth makes eight facets.",
  },
  {
    title: "Corners",
    text: "Every trio of planes meets at one point, found with Cramer's rule. A point counts as a corner only if no other plane cuts it away, which leaves exactly the corners of the finished stone.",
  },
  {
    title: "Facet Outlines",
    text: "Each facet's corners are put in order around its centre, which gives its outline for drawing, its area, and the triangles for the exported mesh.",
  },
  {
    title: "Measuring",
    text: "Width is the narrowest spread across the girdle and length is measured a quarter turn from it, as you would with calipers. Pavilion and crown are measured from the girdle, and volume is built up from pyramids on each facet.",
  },
  {
    title: "Rough Facets",
    text: "Any part of the block a cut doesn't reach is left as rough, so an unfinished design shows where it still needs work.",
  },
  {
    title: "Flat View",
    text: "A line drawing of the facets, without shading, for checking the layout and meets the way a design looks on paper.",
  },
];

function Geometry() {
  return (
    <div className={styles["geometry-container"]}>
      <div className={styles["geometry-frame"]}>
        <div className="zoomable">
          <img
            className={styles["geometry-img"]}
            src={geometryImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["geometry-body"]}>
        <Frame />
        <div className={styles["geometry-intro"]}>
          There's no mesh in the design. Every cut is a plane, and the stone is whatever is left of the block once every plane has cut it. Everything else is worked out from those planes exactly.
        </div>
        <div className={styles["geometry-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["geometry-skill"]}>
              <div className={styles["geometry-skill-title"]}>{skill.title}</div>
              <div className={styles["geometry-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Geometry;