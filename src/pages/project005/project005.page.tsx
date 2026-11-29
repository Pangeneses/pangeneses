import styles from "./project005.page.module.css";
import Header from "../../components/project005/header/header.component";

function Project005Page() {
  return (
    <div className={styles["project005-container"]}>
      <div className={styles["project005-header"]}>
        <Header />
      </div>
    </div>
  );
}

export default Project005Page;
