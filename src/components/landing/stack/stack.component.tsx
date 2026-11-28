import "./stack.component.css";

import banner from "../../../assets/Circuit Banner.webp"

const skills = [
  {
    title: "Languages",
    text: "• C\n• C++\n• C#\n• JavaScript\n• Typescript\n• Python\n• ",
  },
  {
    title: "Front End",
    text: "• Angular\n• React\n• XAML\n•",
  },
  {
    title: "Back End",
    text: "• Node.js\n• Fastify\n• Express\n• WebRTC",
  },
  {
    title: "Data",
    text: "• MongoDB\n• MySQL\n• PostgreSQL\n• Redis\n• Cap'n Proto\n• RPC\n• Exchange Formats",
  },
  {
    title: "Graphics &\n Compute",
    text: "• DirectX12\n• Vulkan\n• Three.js\n• WebGL",
  },
  {
    title: "Infrastructure",
    text: "• Windows 11\n• Ubuntu 26\n• Apache\n• Nginx\n",
  },
  {
    title: "Windows",
    text: "• COM\n• Win32\n• WinRT\n• VBA\n• Navision Dynamics\n• Office",
  },
  {
    title: "Industrial",
    text: "• CAD\n• CAM\n• CNC\n• Vector\n• Manual\n• ERP",
  },
];

function Stack() {
  return (
    <div className="stack-container">
      <div className="stack-img">
        <img className="stack-banner" src={banner} />
      </div>
      <div className="stack-skills">
        {skills.map((skill) => (
          <div key={skill.title} className="stack-skill">
            <div className="stack-skill-title">{skill.title}</div>
            <div className="stack-skill-text">{skill.text}</div>
          </div>
        ))}
      </div>
      <div className="stack-img">
        <img className="stack-banner" src={banner} />
      </div>
    </div>
  );
}

export default Stack;
