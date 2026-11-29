import styles from "./splash.component.module.css";
import landing from "../../../assets/landing/Landing.webp";
import pangeneses from "../../../assets/landing/Pangeneses.webm";
import double_chevron from "../../../assets/landing/Double Chevron.webp";

function Splash() {
  return (
    <div className={styles["splash-container"]}>
        <img className={styles["splash-image"]} src={landing} />
        <video
          className={styles["splash-pangeneses"]}
          src={pangeneses}
          autoPlay
          muted
          playsInline
        />
        <img className={styles["splash-chevrons-down"]} src={double_chevron} />
    </div>
  );
}

export default Splash;
