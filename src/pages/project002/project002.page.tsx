import styles from "./project002.page.module.css";

import Header from "../../components/project002/header/header.component";

function Project002Page() {
  return (
    <div className={styles["project002-container"]}>
      <div className={styles["project002-header"]}>
        <Header />
      </div>
    </div>
  );
}

export default Project002Page;
