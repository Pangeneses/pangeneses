import styles from "./storage.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import storageImg from "../../../assets/project003/project 003-storage.webp";

const skills = [
  {
    title: "Projects",
    text: "Each project is a folder under Iridium's Projects directory. Opening a project loads its scene graph; there's no separate open-scene step, and the project stays open across every app.",
  },
  {
    title: "Models",
    text: "Every model is its own .glb file in the project's Models folder, and the scene graph places them. Several entities can share one model as instances.",
  },
  {
    title: "The Scene Database",
    text: "The scene graph — entities, collections, cameras, lights, animation tracks and hundreds of metadata fields — is stored in the project's own database, not hand-assembled into files.",
  },
  {
    title: "No Background Services",
    text: "Iridium is meant to be installed on other people's computers, so a project must open without a database service left running in the background.",
  },
  {
    title: "Machine Settings",
    text: "Settings for the machine itself live in one JSON file beside the executable, read at startup, kept apart from anything belonging to a project.",
  },
  {
    title: "The .ir77 File",
    text: "Next, a project becomes a single .ir77 file: an uncompressed archive holding its models, data and database, unpacked when opened and packed again on save.",
  },
];

function Storage() {
  return (
    <div className={styles["storage-container"]}>
      <div className={styles["storage-frame"]}>
        <div className="zoomable">
          <img
            className={styles["storage-img"]}
            src={storageImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["storage-body"]}>
        <Frame />
        <div className={styles["storage-intro"]}>
          An Iridium project is a folder on the user's own machine: its models as individual files and its scene graph in the project's own database, with nothing stored anywhere else.
        </div>
        <div className={styles["storage-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["storage-skill"]}>
              <div className={styles["storage-skill-title"]}>{skill.title}</div>
              <div className={styles["storage-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Storage;
