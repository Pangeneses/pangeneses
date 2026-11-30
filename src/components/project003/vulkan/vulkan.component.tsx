import styles from "./vulkan.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import vulkan from "../../../assets/project003/project 003-vulkan.webp";

const skills = [
  {
    title: "PeregrineV",
    text: "A renderer written directly against Vulkan, organised in layers: foundation, memory, resources, descriptors, shaders and pipelines, geometry, per-frame work and lifecycle. Each layer is its own set of components behind interfaces, so parts can be replaced without touching the rest.",
  },
  {
    title: "Frames in Flight",
    text: "The GPU works on up to three frames at once, matched to a triple-buffered swapchain. Each frame in flight has its own command buffer, fences and semaphores, so the CPU prepares the next frame while the GPU is still drawing the last one.",
  },
  {
    title: "Resizing",
    text: "When the window changes size, the swapchain and its framebuffers are rebuilt on the fly. Rendering pauses only for the rebuild and waits for the GPU to finish with the old images first, so rapid resizing never crashes or tears.",
  },
  {
    title: "Memory",
    text: "GPU memory is managed through the Vulkan Memory Allocator. Geometry lives in one large vertex buffer: loaded assets fill part of it and new entities are placed into the free space, rather than every model getting a buffer of its own.",
  },
  {
    title: "Browser UI in Vulkan",
    text: "The interface is a web app running in an embedded Chromium browser that renders off-screen. Each frame it paints is uploaded to a GPU texture and drawn over the 3D scene as a transparent layer in the same render pass, with mouse and keyboard input passed back through to it.",
  },
  {
    title: "Shaders & Materials",
    text: "Shaders are named, reflected and described in a pipeline manifest the engine reads at startup. Models load from glTF, with normal mapping and point lighting in place and the rest of glTF's material extensions on the roadmap.",
  },
];

function Vulkan() {
  return (
    <div className={styles["vulkan-container"]}>
      <div className={styles["vulkan-frame"]}>
        <div className="zoomable">
          <img
            className={styles["vulkan-img"]}
            src={vulkan}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["vulkan-body"]}>
        <Frame />
        <div className={styles["vulkan-intro"]}>
          Iridium renders through PeregrineV, its own Vulkan renderer. Vulkan is
          the low-level graphics API that hands an engine direct control of the
          GPU, from memory to synchronisation, in exchange for writing all of
          that control itself.
        </div>
        <div className={styles["vulkan-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["vulkan-skill"]}>
              <div className={styles["vulkan-skill-title"]}>{skill.title}</div>
              <div className={styles["vulkan-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Vulkan;
