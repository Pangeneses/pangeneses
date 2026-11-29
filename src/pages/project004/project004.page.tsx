import styles from "./project004.page.module.css";
import Header from "../../components/project004/header/header.component";

function Project004Page() {
  return (
    <div className={styles["project004-container"]}>
      <div className={styles["project004-header"]}>
        <Header />
      </div>
    </div>
  );
}

export default Project004Page;
