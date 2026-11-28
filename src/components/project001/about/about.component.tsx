import "./about.component.css";

import about from "../../../assets/project001/project 001.webp";

const skills = [
  {
    title: "Articles",
    text: "A choice was made to host html content in a viewer. User writes their article in html and css files and these are rendered in a textarea as a page. This gives users a higher degree of freedom in how their articles present themselves.",
  },
  {
    title: "Gallery, Videos, and Albums",
    text: "Photo galleries, videos, and music albums each have their own UI/UX. Guest users may index through posts by an influencer and can share deep links with friends. Influencers can freely enter edit mode, and post or edit, and publish content. Content up to 8K video is uploaded to server storage and referenced in the backend schemas.",
  },
  {
    title: "Streaming & Live Chat",
    text: "Live streams run over WebRTC through a self-hosted mediasoup server. The creator uploads once to server and the server forwards the stream to every viewer in real time. Viewers chat alongside the stream in real time. Every stream is recorded through FFmpeg and archived, so it can be replayed later like any other video.",
  },
  {
    title: "Shop",
    text: "Creators sell products directly from the site. Listings are shown as a grid of cards, each opening to its own product page. Payment processing can be customized to every influencers needs",
  },
  {
    title: "Accounts",
    text: "Sign-in runs on its own server. This was originally done to allow a common account for all of Pangeneses. The server Authorization is coded in Fastify. Passwords are encrypted and never passed to users--only ever posted.",
  },
  {
    title: "Back End",
    text: "The site was designed so that everything fit into a common doc schema. The Express serverdefines the schema in terms of a heading, catagory, subcategory, html | state, css | state, img[], audio[], and video[]. With this articles can be written, media stored, and the site can be navigated using automation.",
  },
];

function About() {
  return (
    <div className="about-container">
      <div className="about-img">
        <img className="about-title" src={about} />
      </div>
      <div className="about-body">
        <div className="about-intro">
          House of Red Dragon{" "}
          <a
            className="about-link"
            href="https://houseofreddragon.com"
            target="_blank"
            rel="noreferrer"
          >
            houseofreddragon.com
          </a>
          is an Angular Web App for influencers to host their own content. The
          app is designed to host both individuals and teams.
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
