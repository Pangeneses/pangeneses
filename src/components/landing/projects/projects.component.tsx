import styles from "./projects.component.module.css";

import Frame from "../../widgets/frame/frame.component";
import Preview from "../../widgets/preview/preview.component";

const placeholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="rgb(50,50,55)"/><text x="160" y="108" font-family="sans-serif" font-size="18" fill="rgb(120,120,130)" text-anchor="middle">Image</text></svg>',
  );

import project001 from "../../../assets/project001/project 001.webp";
import project002 from "../../../assets/project002/project 002.webp";
import project003 from "../../../assets/project003/project 003.webp";
import project004 from "../../../assets/project004/project 004.webp";
import project005 from "../../../assets/project005/project 005.webp";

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
    title: "Project Six",
    description: "Short description of the project.",
    image: placeholder,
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
