import { useNavigate } from "react-router";

import "./preview.component.css";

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
    <div className="preview-container" style={{ width, height }} onClick={() => navigate(to)}>
      <div className="preview-border">
        <Border width={width} height={height} radius={radius} thickness={thickness} />
      </div>
      <div className="preview-content" style={{ inset: thickness, borderRadius: inner }}>
        <img className="preview-image" src={image} />
        <div className="preview-title">{title}</div>
        <div className="preview-description">{description}</div>
      </div>
    </div>
  );
}

export default Preview;