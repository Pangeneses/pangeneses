import styles from "./articles.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import articles from "../../../assets/project001/project 001-articles.webp";

const skills = [
  {
    title: "HTML & CSS Composition",
    text: "Articles are written as real web pages. The compose editor has an HTML tab and a CSS tab, and the author writes both by hand, with full control over layout, typography and animation, instead of being boxed into a rich-text editor's formatting.",
  },
  {
    title: "Isolated Rendering",
    text: "Each article renders inside its own Shadow DOM, so the article's CSS can't leak out and restyle the site, and the site's CSS can't leak in and change the article. The stylesheet is inserted as plain text into a style element inside the shadow root, so @media queries, @keyframes and everything else work exactly as written.",
  },
  {
    title: "Preview Matches Published",
    text: "The editor's live preview and the public article page use the same render component. What the author sees while writing is exactly what readers see. A reset on the component's host stops inherited fonts and colours from the surrounding page, so an article looks the same wherever it's shown.",
  },
  {
    title: "Embedding Media",
    text: "Images, audio and video are uploaded through panels beside the editor. Each panel shows the file's type, size and length, lets the author page through, reorder and remove uploads, and has a Copy URL button. The author pastes that URL into an img, audio or video tag in their HTML, and the media is served from the site's own storage.",
  },
  {
    title: "Media Tracking & Cleanup",
    text: "Every upload is recorded in the article's image, audio and video lists as soon as it finishes, so the server always knows which files belong to which article. If the author leaves without saving, a beacon sent as the page closes asks the server to delete any uploaded file that no saved article references. Abandoned drafts never leave orphaned media behind.",
  },
  {
    title: "Sharing & Editing",
    text: "Every published article has its own deep link that readers can copy and share. Its author can open it straight back into the editor, where the HTML, CSS and uploaded media all reload exactly as they were saved.",
  },
];

function Articles() {
  return (
    <div className={styles["articles-container"]}>
      <div className={styles["articles-frame"]}>
        <div className="zoomable">
          <img
            className={styles["articles-img"]}
            src={articles}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["articles-body"]}>
        <Frame />
        <div className={styles["articles-intro"]}></div>
        <div className={styles["articles-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["articles-skill"]}>
              <div className={styles["articles-skill-title"]}>
                {skill.title}
              </div>
              <div className={styles["articles-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Articles;
