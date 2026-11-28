import "./splash.component.css";

import landing from "../../../assets/landing/Landing.webp";
import pangeneses from "../../../assets/landing/Pangeneses.webm";
import double_chevron from "../../../assets/landing/Double Chevron.webp";

function Splash() {
  return (
    <div className="splash-container">
        <img className="splash-image" src={landing} />
        <video
          className="splash-pangeneses"
          src={pangeneses}
          autoPlay
          muted
          playsInline
        />
        <img className="splash-chevrons-down" src={double_chevron} />
    </div>
  );
}

export default Splash;
