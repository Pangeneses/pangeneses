import styles from "./framework.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import frameworkImg from "../../../assets/project003/project 003-framework.webp";

const skills = [
  {
    title: "Enlisted Objects",
    text: "Every object carries four 128-bit identities — its own instance, the interface it was enlisted as, its class, and the module it belongs to — along with who sent it and why. Modules publish their GUIDs in dictionaries, so any identity can be looked up by name and any name turned back into its GUID.",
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
    title: "Operands and Layouts",
    text: "Values live in operands, each holding typed values in named slots. Every operand type declares its layout — which slots it has, the type each one takes, and any rule its value must pass — and every write is checked against it. A sealed operand can be read but never changed.",
  },
  {
    title: "Operations",
    text: "An operation works like an operator in C++: the left-hand operand is the one that changes, the right-hand one is read-only and can carry anything from a number to a whole tagged object. Each operation is named by its operand type and opcode, and a patch maps every pair to the code that runs it.",
  },
  {
    title: "Stacks",
    text: "Work is a stack of operations with a lifecycle: open while it's filled, sealed, running, then complete or failed, and finally released. Before anything runs, every operation is checked to have an implementation. The run stops at the first failure, and each operation keeps its own result, so a finished stack is a full record of what ran, in order, and where it stopped.",
  },
  {
    title: "The Return System",
    text: "Every call returns a typed result — success, failure, true, false, out of range, sealed, invalidated and dozens more — each a GUID, carrying the object that produced it, a message and the time. Results are written once and never change, so they can be trusted as a record.",
  },
  {
    title: "Servers as Modules",
    text: "Operations are supplied by servers, loaded by name at run time. A host opens the module, calls its factory, and gets back a dispatch interface for creating operands, getting stacks and running them. It never includes the server's code, only the framework's interfaces and the GUIDs the server publishes.",
  },
  {
    title: "Self-Describing Servers",
    text: "Every server can list each operation it runs, by name. The list is generated from the server's own registrations, so it can never drift from what the server can actually do, and a client turns the names back into GUIDs through the server's dictionaries.",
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
          answers to, and how every call it makes turned out. On top of that
          identity it runs work as data: typed operands, operations and stacks,
          supplied by servers that are loaded at run time and describe
          themselves.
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
