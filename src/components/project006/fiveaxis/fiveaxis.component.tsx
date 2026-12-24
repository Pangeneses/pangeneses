import styles from "./fiveaxis.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import fiveaxisImg from "../../../assets/project006/project 006-fiveaxis.webp";

const skills = [
  {
    title: "Tool Centre Control",
    text: "With G234, the program says where the tip is on the part. The app works out how the machine has to move to keep it there while the table turns under it.",
  },
  {
    title: "Tilted Work",
    text: "With G254, the part is tilted, held still and cut from the side as an ordinary 3 axis job.",
  },
  {
    title: "Leaning Tools",
    text: "Every tool shape can cut at any angle, so the side of a ball end mill can form the wall of a blade.",
  },
  {
    title: "The Machine",
    text: "Where the table tilts and spins, how far it can go and which way it turns are all part of the model. Tilting too far gives a warning.",
  },
  {
    title: "The Impeller",
    text: "Six blades, 1.5 mm thick at the rim, with a hub that curves up to the bore. The tool leans with each blade as it cuts both sides.",
  },
  {
    title: "Checked",
    text: "The geometry was tested with holes drilled into the side and back of a block, which came out within a thousandth of a millimetre of where they belong.",
  },
];

function Fiveaxis() {
  return (
    <div className={styles["fiveaxis-container"]}>
      <div className={styles["fiveaxis-frame"]}>
        <div className="zoomable">
          <img
            className={styles["fiveaxis-img"]}
            src={fiveaxisImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["fiveaxis-body"]}>
        <Frame />
        <div className={styles["fiveaxis-intro"]}>
          A table that tilts on B and spins on C holds the block, and the app follows it with all five axes moving at once. This impeller was cut from a solid block by a program running in the app, then rendered in Blender.
        </div>
        <div className={styles["fiveaxis-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["fiveaxis-skill"]}>
              <div className={styles["fiveaxis-skill-title"]}>{skill.title}</div>
              <div className={styles["fiveaxis-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Fiveaxis;
