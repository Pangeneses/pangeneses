import styles from "./compute.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import computeImg from "../../../assets/project003/project 003-compute.webp";

const skills = [
  {
    title: "Programs",
    text: "Each program is one block of OpenCL code, with its typed constants and settings declared inside it. Compute is a generator: it runs whatever program it's given, rather than being hard-wired to one solver.",
  },
  {
    title: "One Interface",
    text: "Every program uses the same screen: a dropdown that fills the code box, and one compile-and-run button. There are no per-program panels, so a new program never means new UI.",
  },
  {
    title: "Results",
    text: "Each run writes its output into the project's data folder under a stable name, so running a program again simply replaces its previous results.",
  },
  {
    title: "Display Belongs to Fields",
    text: "Compute never draws. Any visualization — orbital shapes, energy levels — is a Fields program reading Compute's output, which keeps both apps generic.",
  },
  {
    title: "Atomic Orbitals",
    text: "The first program builds Hartree–Fock orbital tables: the electron structure of atoms, computed on the GPU and handed to Fields to visualize.",
  },
  {
    title: "Generic by Design",
    text: "Nothing in the engine is tailored to chemistry or any single case. Iridium provides generic execution, and everything specific lives in the programs themselves.",
  },
];

function Compute() {
  return (
    <div className={styles["compute-container"]}>
      <div className={styles["compute-frame"]}>
        <div className="zoomable">
          <img
            className={styles["compute-img"]}
            src={computeImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["compute-body"]}>
        <Frame />
        <div className={styles["compute-intro"]}>
          Compute is Iridium's simulation app. It runs scientific programs on the GPU through OpenCL, and saves their results for Fields to visualize — computation and display kept as separate jobs.
        </div>
        <div className={styles["compute-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["compute-skill"]}>
              <div className={styles["compute-skill-title"]}>{skill.title}</div>
              <div className={styles["compute-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Compute;
