import styles from "./interface.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import interfaceImg from "../../../assets/project003/project 003-interface.webp";

const skills = [
  {
    title: "App Shell",
    text: "The interface is a shell of apps — Aurum, Fields and Compute — with a footer for switching between them that shows which one is active. A project opened on the landing page stays open as you move from app to app.",
  },
  {
    title: "Per-App Menus",
    text: "There's no shared header. Each app supplies its own menu bar — File, Edit and the rest — through one reusable header component, so apps stay independent instead of growing into one monolithic UI.",
  },
  {
    title: "Talking to the Engine",
    text: "The interface never touches engine objects directly. It sends JSON commands through the browser bridge to the engine's modules, and the engine answers the same way, so the UI can change freely without the C++ changing with it.",
  },
  {
    title: "Viewport Layout",
    text: "The interface decides where the 3D views go. One to four camera views are placed from the UI, and the engine renders into exactly the space the layout gives it.",
  },
  {
    title: "Input",
    text: "Mouse and keyboard input reach the interface through the engine, which passes it into the browser, so the UI behaves like any web page while living inside a native application.",
  },
  {
    title: "Opening Projects",
    text: "Iridium starts with no project. You pick one on the landing page, and File → Open Project switches to another from inside any app, with each app loading its own content from the open project.",
  },
];

function Interface() {
  return (
    <div className={styles["interface-container"]}>
      <div className={styles["interface-frame"]}>
        <div className="zoomable">
          <img
            className={styles["interface-img"]}
            src={interfaceImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["interface-body"]}>
        <Frame />
        <div className={styles["interface-intro"]}>
          Iridium's interface is an Angular web app running inside the engine's embedded Chromium browser. It's drawn over the 3D scene as a transparent layer, so the viewport and the tools share one window without a native UI toolkit in sight.
        </div>
        <div className={styles["interface-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["interface-skill"]}>
              <div className={styles["interface-skill-title"]}>{skill.title}</div>
              <div className={styles["interface-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Interface;
