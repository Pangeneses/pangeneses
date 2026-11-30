import styles from "./framework.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import frameworkImg from "../../../assets/project003/project 003-framework.webp";

const skills = [
  {
    title: "Enlisted Objects",
    text: "Every object carries four 128-bit identities — its own instance, the interface it was enlisted as, its class, and the module it belongs to — along with who sent it and why. Modules publish their GUIDs in dictionaries, so any identity can be looked up by name.",
  },
  {
    title: "Time-Aware Identity",
    text: "An object's identity includes its lifetime. Each one records when it was enlisted, and when it's delisted it records the moment and the condition that ended it, so a dead object can still say what retired it instead of simply vanishing.",
  },
  {
    title: "Interfaces on Demand",
    text: "Any object can be asked for an interface by GUID and hands back a safe, shared pointer to exactly that view of itself, sharing ownership with the original. Code holds contracts, never concrete classes.",
  },
  {
    title: "Operation Stacks",
    text: "Work is described as stacks of operations — an operator named by GUID with its operands — and run by patches that map each operator to its implementation. Stacks can be sealed, walked forwards or backwards, and gated: an operation waits until the operands it needs are free, then runs and retires.",
  },
  {
    title: "The Return System",
    text: "Every call returns a typed result — success, failure, true, false, out of range, sealed, invalidated and dozens more — each a GUID, carrying the object that produced it and a message. Multi-step work checks each step and stops at the first failure.",
  },
  {
    title: "Logging",
    text: "There's no printf anywhere. Any result raised with a message is written, timestamped and tagged with its process, to one shared log, so the engine and its browser processes report into the same record of what went wrong and where.",
  },
];

function Framework() {
  return (
    <div className={styles["framework-container"]}>
      <div className={styles["framework-frame"]}>
        <div className="zoomable">
          <img
            className={styles["framework-img"]}
            src={frameworkImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["framework-body"]}>
        <Frame />
        <div className={styles["framework-intro"]}>
          Underneath every module sits the Iridium Framework, Pangeneses' own
          C++ runtime. Every object in the engine is enlisted with it: it knows
          what the object is, what it can become, when it was created, who it
          answers to, and how every call it makes turned out.
        </div>
        <div className={styles["framework-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["framework-skill"]}>
              <div className={styles["framework-skill-title"]}>
                {skill.title}
              </div>
              <div className={styles["framework-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Framework;
