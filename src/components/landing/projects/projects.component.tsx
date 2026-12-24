import styles from "./projects.component.module.css";

import Frame from "../../widgets/frame/frame.component";
import Preview from "../../widgets/preview/preview.component";

import project001 from "../../../assets/project001/project 001.webp";
import project002 from "../../../assets/project002/project 002.webp";
import project003 from "../../../assets/project003/project 003.webp";
import project004 from "../../../assets/project004/project 004.webp";
import project005 from "../../../assets/project005/project 005.webp";
import project006 from "../../../assets/project006/project 006.webp";

const projects = [
  {
    title: "houseofreddragon.com",
    description:
      "House of Red Dragon — a creative platform for photo albums, video, live streaming and a shop. Angular, Fastify and MongoDB, with WebRTC streaming via mediasoup.",
    image: project001,
    to: "/projects/one",
  },
  {
    title: "pangeneses.com",
    description:
      "This site: a static React + TypeScript build with custom WebGL components.",
    image: project002,
    to: "/projects/two",
  },
  {
    title: "Iridium Engine",
    description:
      "A C++20 Vulkan rendering engine with an embedded Chromium UI, built for scenes, fields and simulation. glTF scenes, normal mapping, and a modular JSON-piped server architecture.",
    image: project003,
    to: "/projects/three",
  },
  {
    title: "Chess Web App",
    description:
      "A 3D chess game in Angular and Three.js, with a complete rules engine kept separate from the graphics.",
    image: project004,
    to: "/projects/four",
  },
  {
    title: "Carats",
    description:
      "A gem faceting studio in Angular and Three.js. Design a stone cut by cut, ray traced with real optics, scored for light return, and exported as a cutting sheet or STL.",
    image: project005,
    to: "/projects/five",
  },
  {
    title: "CAM",
    description:
      "A G-code simulator in Angular and Three.js. Watch a program cut the block on 3 to 5 axes, catch crashes before they reach a machine, and print the setup sheet.",
    image: project006,
    to: "/projects/six",
  },
];

function Projects() {
  return (
    <div className={styles["projects-container"]}>
      <div className={styles["projects-grid"]}>
        <Frame />
        {projects.map((project) => (
          <Preview key={project.to} {...project} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
