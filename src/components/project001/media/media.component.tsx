import styles from "./media.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import media from "../../../assets/project001/project 001.webp";

function Media() {
  return (
    <div className={styles["media-container"]}>
      <div className={styles["media-body"]}>
        <Frame />
        Photo galleries, videos, and music albums each have their own UI/UX.
        Guest users may index through posts by an influencer and can share deep
        links with friends. Influencers can freely enter edit mode, and post or
        edit, and publish content. Content up to 8K video is uploaded to server
        storage and referenced in the backend schemas. Media upload follows the
        same pattern as Articles except the Media is presented from the uploaded
        list. Large video files are uploaded in chunks. No transcoding is
        currently applied to the media, so files remain in uploaded format. Upload
        limits can be applied but limits were removed for my own instance.
      </div>
      <div className={styles["media-frame"]}>
        <div className="zoomable">
          <img
            className={styles["media-img"]}
            src={media}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
    </div>
  );
}

export default Media;
