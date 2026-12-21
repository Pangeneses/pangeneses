import styles from "./files.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import filesImg from "../../../assets/project005/project 005-files.webp";

const skills = [
  {
    title: "Carats Files",
    text: "Designs save as .carats files: the cuts, the material and the block, in plain JSON.",
  },
  {
    title: "GemCad Import",
    text: "Opens GemCad designs in both its text .asc format and its binary .gem format, reading the facet planes, tiers and notes and scaling them to a 10 mm stone.",
  },
  {
    title: "Cutting Sheet",
    text: "Prints a sheet with four views of the stone, each facet numbered, the dimensions and ratios, and a table of every cut with its angle, depth, index list and notes. The print dialog saves it as a PDF.",
  },
  {
    title: "STL Export",
    text: "Exports the stone as a closed, watertight mesh in millimetres with Z up, for Blender, CAD, or scaling up and printing as a model.",
  },
  {
    title: "Native Save",
    text: "Where the browser allows, Save opens the system's own save dialog. Elsewhere the file downloads.",
  },
  {
    title: "No Account",
    text: "Everything runs in the browser. Designs stay on your machine, and nothing is sent to a server.",
  },
];

function Files() {
  return (
    <div className={styles["files-container"]}>
      <div className={styles["files-frame"]}>
        <div className="zoomable">
          <img
            className={styles["files-img"]}
            src={filesImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["files-body"]}>
        <Frame />
        <div className={styles["files-intro"]}>
          Designs go in and out in the formats cutters already use, and come out as something you can take to the machine.
        </div>
        <div className={styles["files-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["files-skill"]}>
              <div className={styles["files-skill-title"]}>{skill.title}</div>
              <div className={styles["files-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Files;