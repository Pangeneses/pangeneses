import styles from "./tooling.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import toolingImg from "../../../assets/project003/project 003-tooling.webp";

const skills = [
  {
    title: "C++20 Toolchain",
    text: "The engine is C++20, compiled with Clang and built with CMake and Ninja. Windows and input come from SDL3, and shaders are compiled to SPIR-V by the engine's own build script.",
  },
  {
    title: "Language Server",
    text: "clangd runs throughout, and keeping it working is treated as seriously as keeping the build passing — an engine this size is only workable with accurate code navigation.",
  },
  {
    title: "Headers over Modules",
    text: "C++20 modules were tried and abandoned for headers, because the compiler and build tooling couldn't yet support them reliably at this scale.",
  },
  {
    title: "AddressSanitizer",
    text: "Memory errors — uninitialised Vulkan structures, buffer overruns during resizing — are hunted with AddressSanitizer in debug builds, which caught bugs that showed up only as random crashes.",
  },
  {
    title: "Backtraces",
    text: "When debuggers couldn't cope with Chromium's multi-process model, raw backtraces captured inside the suspect function and resolved with addr2line pinned the faults down instead.",
  },
  {
    title: "Shipping Chromium",
    text: "The embedded browser loads its own libraries and resources from beside the executable, with the library search path set so the engine always finds its bundled copy first.",
  },
];

function Tooling() {
  return (
    <div className={styles["tooling-container"]}>
      <div className={styles["tooling-frame"]}>
        <div className="zoomable">
          <img
            className={styles["tooling-img"]}
            src={toolingImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["tooling-body"]}>
        <Frame />
        <div className={styles["tooling-intro"]}>
          Iridium is built on Linux with a modern C++ toolchain — and debugged with whatever works when the usual tools don't, because an engine embedding a multi-process browser breaks a few assumptions.
        </div>
        <div className={styles["tooling-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["tooling-skill"]}>
              <div className={styles["tooling-skill-title"]}>{skill.title}</div>
              <div className={styles["tooling-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tooling;
