import styles from "./server.component.module.css";
import Frame from "../../widgets/frame/frame.component";
import server from "../../../assets/project001/project 001-server.webp";

const skills = [
  {
    title: "One Document Schema",
    text: "Everything on the site is one kind of document: a heading, category, subcategory, HTML, CSS, and lists of images, audio and video, plus its author, title, description and draft flag. Articles, galleries, films, albums, streams and shop listings are all the same schema, told apart by their heading.",
  },
  {
    title: "HTML & CSS as State",
    text: "The HTML and CSS fields hold whatever a section needs. An article stores its page there; a live stream stores its stream ID in the HTML field while it's on air, then clears it when the recording is attached. One schema covers static content and live state alike.",
  },
  {
    title: "Generic Routes",
    text: "The Express server needs no special routes per section. Every document goes through the same create, read, update, patch and delete endpoints, filtered by heading, category and subcategory, which is why adding the shop required no server changes at all.",
  },
  {
    title: "Media Storage",
    text: "Uploads are stored on the server under random 32-character names, so files never collide, and documents reference them by name. Media is served from its own host that bypasses the site's tunnel, so large video doesn't compete with page traffic.",
  },
  {
    title: "Orphan Cleanup",
    text: "When a document or upload is removed, the server deletes the file only if no other document still references it, checking and deleting in parallel. Uploads abandoned in an unsaved editor are cleaned up through a beacon sent as the page closes.",
  },
  {
    title: "Automation",
    text: "Because every page is a document with a predictable structure, the site can be navigated, populated and linked by code: deep links open any item at /site/<id>, and content can be written, stored and published programmatically.",
  },
];

function Server() {
  return (
    <div className={styles["server-container"]}>
      <div className={styles["server-frame"]}>
        <div className="zoomable">
          <img
            className={styles["server-img"]}
            src={server}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["server-body"]}>
        <Frame />
        <div className={styles["server-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["server-skill"]}>
              <div className={styles["server-skill-title"]}>{skill.title}</div>
              <div className={styles["server-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Server;
