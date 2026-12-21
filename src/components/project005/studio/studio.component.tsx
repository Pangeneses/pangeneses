import styles from "./studio.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import studioImg from "../../../assets/project005/project 005-studio.webp";

const skills = [
  {
    title: "Cut List",
    text: "Each row is one cut: pavilion or crown, the angle on the quadrant, how far the facet sits from the centre, and the index teeth. Rows drag to reorder, and each has notes for the cutting sheet.",
  },
  {
    title: "Index Shorthand",
    text: "Teeth are typed the way cutters write them, 03-15-27-39, or as a start and step: 3/12 fills in every twelfth tooth around the indexer when you leave the box.",
  },
  {
    title: "Meet Points",
    text: "Dots mark every corner where four or more facets come together. Green is a clean meet, yellow is a near miss to tighten, so you can see a meet go true as you adjust the depth.",
  },
  {
    title: "Live Measurements",
    text: "Width, length, table, pavilion depth, crown height and volume, with each as a ratio of the width, recalculated on every keystroke.",
  },
  {
    title: "Material",
    text: "Refractive index, dispersion and up to three body colours along the crystal axes, with the axes tilted, turned and rolled to match how the stone is oriented in the rough.",
  },
  {
    title: "Help",
    text: "A help panel inside the studio covers every field, button and shortcut, so a first-time visitor can cut a stone without reading anything else.",
  },
];

function Studio() {
  return (
    <div className={styles["studio-container"]}>
      <div className={styles["studio-frame"]}>
        <div className="zoomable">
          <img
            className={styles["studio-img"]}
            src={studioImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["studio-body"]}>
        <Frame />
        <div className={styles["studio-intro"]}>
          The studio is a cut list beside a live stone. Every change to a cut redraws the stone and its measurements straight away, so you design by trying angles rather than working them out on paper.
        </div>
        <div className={styles["studio-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["studio-skill"]}>
              <div className={styles["studio-skill-title"]}>{skill.title}</div>
              <div className={styles["studio-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Studio;