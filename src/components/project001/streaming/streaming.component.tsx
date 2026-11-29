import styles from "./streaming.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import streaming from "../../../assets/project001/project 001-stream.webp";

const skills = [
  {
    title: "WebRTC & Mediasoup",
    text: "Streams run over WebRTC through a self-hosted mediasoup SFU on the Node backend. The creator sends one stream to the server and the server forwards it to every viewer, so the creator's upload never multiplies with the audience and latency stays under a second.",
  },
  {
    title: "Signalling",
    text: "Socket.IO carries the setup between browser and server. Each side loads the router's codec capabilities, then opens a transport — send for the creator, receive for viewers — exchanges DTLS parameters to secure it, and starts producing or consuming the camera and microphone tracks.",
  },
  {
    title: "Broadcasting",
    text: "Creators go live from the Broadcast page once the stream has a title, description and category. The camera captures at 1080p with echo cancellation, noise suppression and automatic gain on the microphone, a local preview shows what's going out, and the creator watches chat in the same view. Leaving the page mid-stream ends the broadcast and releases the camera.",
  },
  {
    title: "Live & Archived",
    text: "The broadcasts page separates live streams from past ones. The same viewer plays both, so a stream that has ended stays watchable from the same page. There are deliberately no viewer counts, likes or other metrics.",
  },
  {
    title: "Live Chat",
    text: "Chat is public to everyone watching and exists only while the stream is live. Messages are stored per stream on the server; viewers and creators poll for new ones every second, each asking only for messages newer than the last one received. Messages are de-duplicated and kept in time order, and when the creator ends the stream its chat is deleted with it.",
  },
  {
    title: "Recording",
    text: "The creator's browser records the broadcast as it goes out, using the MediaRecorder API — VP9 and Opus in WebM where supported, falling back to plain WebM or MP4. When the stream ends, the recording is uploaded and attached to the stream's document, which turns it from a live stream into an archived video on the same page.",
  },
];

function Streaming() {
  return (
    <div className={styles["streaming-container"]}>
      <div className={styles["streaming-frame"]}>
        <div className="zoomable">
          <img
            className={styles["streaming-img"]}
            src={streaming}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["streaming-body"]}>
        <Frame />
        <div className={styles["streaming-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["streaming-skill"]}>
              <div className={styles["streaming-skill-title"]}>
                {skill.title}
              </div>
              <div className={styles["streaming-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Streaming;
