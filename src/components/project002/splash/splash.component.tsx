import styles from "./splash.component.module.css";

import project from "../../../assets/project002/Backdrop.webp"
import pangeneses from "../../../assets/project002/Pangeneses.webp"
import double_chevron from "../../../assets/landing/Double Chevron.webp";

function Splash() {
  return (
    <div className={styles["splash-container"]}>
        <img className={styles["splash-image"]} src={project} />
        <img className={styles["splash-title"]} src={pangeneses}/>
        <img className={styles["splash-chevrons-down"]} src={double_chevron} />
    </div>
  );
}

export default Splash;
