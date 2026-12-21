import styles from "./rendering.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import renderingImg from "../../../assets/project005/project 005-rendering.webp";

const skills = [
  {
    title: "Into the Stone",
    text: "Each ray finds the facet it enters, splits into reflected and refracted light by the Fresnel equations, and bends by Snell's law.",
  },
  {
    title: "Inside",
    text: "Light bounces up to eight times inside, reflecting totally wherever it hits a facet beyond the critical angle, which is what makes a well cut stone bright.",
  },
  {
    title: "Colour",
    text: "Colour is absorbed with distance travelled. With more than one axis switched on, the absorption depends on the direction light travels through the crystal, so pleochroic stones change colour as they turn.",
  },
  {
    title: "Fire",
    text: "With dispersion set, red, green and blue are traced separately with slightly different refractive indices, so white light splits into spectral flashes.",
  },
  {
    title: "Frost",
    text: "Frosted cuts scatter the light passing through them, for the satin finish cutters use on some facets.",
  },
  {
    title: "Sharpening",
    text: "While the view is still, each frame adds another pass with the camera shifted slightly within its pixel. Up to 64 passes are averaged into a smooth, antialiased stone, lit by an HDR panorama.",
  },
];

function Rendering() {
  return (
    <div className={styles["rendering-container"]}>
      <div className={styles["rendering-frame"]}>
        <div className="zoomable">
          <img
            className={styles["rendering-img"]}
            src={renderingImg}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["rendering-body"]}>
        <Frame />
        <div className={styles["rendering-intro"]}>
          The stone is ray traced in a GLSL shader. Each pixel follows light into the stone, around inside it, and back out, through the same planes the studio uses, so what you see is how that design actually handles light.
        </div>
        <div className={styles["rendering-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["rendering-skill"]}>
              <div className={styles["rendering-skill-title"]}>{skill.title}</div>
              <div className={styles["rendering-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Rendering;