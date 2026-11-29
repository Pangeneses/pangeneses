import styles from "./project006.page.module.css";
import Header from "../../components/project006/header/header.component";

function Project006Page() {
  return (
    <div className={styles["project006-container"]}>
      <div className={styles["project006-header"]}>
        <Header />
      </div>
    </div>
  );
}

export default Project006Page;
