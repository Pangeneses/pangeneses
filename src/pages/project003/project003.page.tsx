import styles from "./project003.page.module.css";
import Header from "../../components/project003/header/header.component";

function Project003Page() {
  return (
    <div className={styles["project003-container"]}>
      <div className={styles["project003-header"]}>
        <Header />
      </div>
    </div>
  );
}

export default Project003Page;
