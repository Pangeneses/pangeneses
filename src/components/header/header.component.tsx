import './header.component.css'

import emblem from "../../assets/Emblem.webp";

const sections = [
  { id: 'landing', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
]

function Header() {
  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="header-container">
      <div className="header-index">
        {sections.map((section) => (
          <div
            key={section.id}
            className="header-item"
            onClick={() => scrollTo(section.id)}
          >
            {section.label}
          </div>
        ))}
      </div>
      <img className="header-emblem" src={emblem} />
    </div>
  )
}

export default Header