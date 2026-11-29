import styles from './header.component.module.css';
import emblem from "../../../assets/Emblem.webp";

const sections = [
  { id: 'contact', label: 'Contact' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'splash', label: 'Home' },
]

function Header() {
  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={styles["header-container"]}>
      <div className={styles["header-index"]}>
        {sections.map((section) => (
          <div
            key={section.id}
            className={styles["header-item"]}
            onClick={() => scrollTo(section.id)}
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