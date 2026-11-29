import { useNavigate } from "react-router";

import styles from "./preview.component.module.css";
import Border from "../border/border.component";

interface PreviewProps {
  image: string;
  title: string;
  description: string;
  to: string;
  width?: number;
  height?: number;
  radius?: number;
  thickness?: number;
}

function Preview({ image, title, description, to, width = 400, height = 350, radius = 24, thickness = 8 }: PreviewProps) {
  const navigate = useNavigate();
  const inner = Math.max(radius - thickness, 0);

  return (
    <div className={styles["preview-container"]} style={{ width, height }} onClick={() => navigate(to)}>
      <div className={styles["preview-border"]}>
        <Border width={width} height={height} radius={radius} thickness={thickness} />
      </div>
      <div className={styles["preview-content"]} style={{ inset: thickness, borderRadius: inner }}>
        <img className={styles["preview-image"]} src={image} />
        <div className={styles["preview-title"]}>{title}</div>
        <div className={styles["preview-description"]}>{description}</div>
      </div>
    </div>
  );
}

export default Preview;