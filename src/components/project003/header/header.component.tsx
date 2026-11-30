import styles from './header.component.module.css';
import { useNavigate } from "react-router";

import emblem from "../../../assets/Emblem.webp";

const sections = [
  { id: 'compute', label: 'Compute' },
  { id: 'fields', label: 'Fields' },
  { id: 'aurum', label: 'Aurum' },
  { id: 'scene', label: 'Scene' },
  { id: 'vulkan', label: 'Vulkan' },
  { id: 'framework', label: 'Framework' },
  { id: 'about', label: 'About' },
  { id: 'splash', label: 'Home' },
]

function Header() {
  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navigate = useNavigate();

  return (
    <div className={styles["header-container"]}>
      <div className={styles["header-index"]}>
        {sections.map((section) => (
          <div
            key={section.id}
            className={styles["header-item"]}
            onClick={() =>
              section.id === "splash" ? navigate("/") : scrollTo(section.id)
            }
          >
            {section.label}
          </div>
        ))}
      </div>
      <img className={styles["header-emblem"]} src={emblem} />
    </div>
  )
}

export default Header