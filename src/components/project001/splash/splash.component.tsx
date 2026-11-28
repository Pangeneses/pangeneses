import "./splash.component.css";

import project from "../../../assets/project001/Backdrop.webp"
import hord from "../../../assets/project001/HoRD.webp"
import double_chevron from "../../../assets/landing/Double Chevron.webp";

function Splash() {
  return (
    <div className="splash-container">
        <img className="splash-image" src={project} />
        <img className="splash-title" src={hord}/>
        <img className="splash-chevrons-down" src={double_chevron} />
    </div>
  );
}

export default Splash;
