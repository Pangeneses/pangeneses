import styles from "./fields.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import fieldsImg from "../../../assets/project003/project 003-fields.webp";

const skills = [
  {
    title: "Generic Programs",
    text: "A field program is just its function. The drawing — clouds, slices and the rest — is shared by every program, so a new visualization is a new function, not new rendering code.",
  },
  {
    title: "Live Constants",
    text: "A program's constants live in its function and are driven by sliders, so a field can be explored by dragging rather than by editing and rerunning.",
  },
  {
    title: "Program Library",
    text: "Fields ships with built-in programs and keeps each project's own fields alongside them, saved by name in one project file and picked from a dropdown, or added new.",
  },
  {
    title: "Visualizing Compute",
    text: "Fields can load results produced by the Compute app — such as atomic orbital data — and draw them like any other field, without the two apps being tied together.",
  },
  {
    title: "Views",
    text: "Switching views turns one field into several readings: a 3D surface, a side-on profile, or a top-down height map.",
  },
  {
    title: "Samples",
    text: "Strange attractors, ripples and spirographs ship as example programs, each showing a different way a function can become a shape.",
  },
];

function Fields() {
  return (
    <div className={styles["fields-container"]}>
      <div className={styles["fields-frame"]}>
        <div className="zoomable">
          <img
            className={styles["fields-img"]}
            src={fieldsImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["fields-body"]}>
        <Frame />
        <div className={styles["fields-intro"]}>
          Fields turns mathematical functions into living 3D visualizations. Write a function, and Fields draws it — as a cloud, a slice or a surface — and redraws it as you adjust it.
        </div>
        <div className={styles["fields-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["fields-skill"]}>
              <div className={styles["fields-skill-title"]}>{skill.title}</div>
              <div className={styles["fields-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Fields;
