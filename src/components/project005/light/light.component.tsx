import styles from "./light.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import lightImg from "../../../assets/project005/project 005-light.webp";

const skills = [
  {
    title: "The Score",
    text: "Parallel rays are sent straight down through the crown and followed through the stone. The score is the share that comes back out of the crown rather than leaking through the pavilion.",
  },
  {
    title: "The Leak Map",
    text: "A view of the stone from above in which each pixel shows where its light ends up: bright where it returns through the crown, red where it's lost out the back.",
  },
  {
    title: "Same Physics",
    text: "The score and the map both use the same reflection, refraction and total internal reflection as the rendered stone, so they agree with what you see.",
  },
  {
    title: "Material Aware",
    text: "Both depend on the refractive index, so a design tuned for quartz can be checked in sapphire or diamond with one change.",
  },
  {
    title: "Turn and Look",
    text: "The map can be orbited like the stone, to see which facets are letting light out and from which side.",
  },
  {
    title: "Comparing Angles",
    text: "Changing a pavilion angle updates the score at once, so the best angle for a material can be found by trying a few.",
  },
];

function Light() {
  return (
    <div className={styles["light-container"]}>
      <div className={styles["light-frame"]}>
        <div className="zoomable">
          <img
            className={styles["light-img"]}
            src={lightImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["light-body"]}>
        <Frame />
        <div className={styles["light-intro"]}>
          The question a cutter cares about most is how much light comes back to the viewer. Carats answers it with a score and a picture.
        </div>
        <div className={styles["light-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["light-skill"]}>
              <div className={styles["light-skill-title"]}>{skill.title}</div>
              <div className={styles["light-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Light;