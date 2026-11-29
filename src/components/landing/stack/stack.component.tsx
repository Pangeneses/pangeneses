import styles from "./stack.component.module.css";
import Frame from "../../widgets/frame/frame.component";
import banner from "../../../assets/landing/Circuit Banner.webp"

const skills = [
  {
    title: "Languages",
    text: "• C\n• C++\n• C#\n• JavaScript\n• Typescript\n• Python\n• VBA",
  },
  {
    title: "Front End",
    text: "• Angular\n• React\n• XAML\n• CEF (Chromium)",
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
    title: "Acceleration",
    text: "• OpenCL\n• DirectX12\n• Vulkan\n• Three.js\n• WebGL\n• Blender\n• Unreal\n• Source",
  },
  {
    title: "Infrastructure",
    text: "• Windows 11\n• Ubuntu 26\n• Apache\n• Nginx\n• Cloudflare\n• Cloudflare Tunnel\n• Git",
  },
  {
    title: "Windows",
    text: "• COM\n• Win32\n• WinRT\n• PowerShell\n• Navision Dynamics\n• Office\n• Azure",
  },
  {
    title: "Industrial",
    text: "• CAD\n• CAM\n• CNC\n• Vector\n• Manual\n• ERP",
  },
];

function Stack() {
  return (
    <div className={styles["stack-container"]}>
      <div className={styles["stack-img"]}>
        <img className={styles["stack-banner"]} src={banner} />
      </div>
      <div className={styles["stack-skills"]}>
        <Frame />
        {skills.map((skill) => (
          <div key={skill.title} className={styles["stack-skill"]}>
            <div className={styles["stack-skill-title"]}>{skill.title}</div>
            <div className={styles["stack-skill-text"]}>{skill.text}</div>
          </div>
        ))}
      </div>
      <div className={styles["stack-img"]}>
        <img className={styles["stack-banner"]} src={banner} />
      </div>
    </div>
  );
}

export default Stack;
