import "./about.component.css";

import profile from "../../../assets/landing/Profile.png";

const skills = [
  {
    title: "Systems Development",
    text: "I have worked on developing my own API framework, real-time rendering engines, game architecture, full-stack platforms, ERP, and self-hosted infrastructure. I aim to understand every layer, from the code to the GPU to the network edge.",
  },
  {
    title: "Research and Business",
    text: "I have completed a BA in Economics and Philosophy, a Diploma of Science and am completing a 2 year Technology Diploma in Software Development. In total I have over 300cr. in topics such as Math, Physics, Biology, Fine Art, and Political Science.",
  },
  {
    title: "Industrial Production",
    text: "I have 15 years industrial, with 10 years in CNC and machining, welding, and architectural millwork. I am fluent in tolerances, finishes, materials and processes. I have extensively used various CAD packages including AutoCAD and Fusion.",
  },
  {
    title: "Visual Arts",
    text: "I have a digital arts background including a 2 year Game Design Diploma from VFS. I've 3D modeled and worked with raster and vector imaging since the 90's. I have spent time in photography and painting. I care how things look as much as how they work.",
  },
];

function About() {
  return (
    <div className="about-container">
      <div className="about-img">
        <img className="about-profile" src={profile} />
      </div>
      <div className="about-body">
        <div className="about-intro">
          Pangeneses from Greek translates to All Creations. This is where my projects 
          come together — software, research, development. I build
          everything from rendering engines to the servers this site runs on.
        </div>
        <div className="about-skills">
          {skills.map((skill) => (
            <div key={skill.title} className="about-skill">
              <div className="about-skill-title">{skill.title}</div>
              <div className="about-skill-text">{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
