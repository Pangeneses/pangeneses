import "./footer.component.css";

import banner from "../../../assets/Footer Banner.webp";

import { SiIndeed, SiBluesky, SiYoutube, SiReddit, SiInstagram } from "react-icons/si";

const follow = [
  {
    label: "Indeed",
    href: "https://www.linkedin.com/in/entangledlogic/",
    Icon: SiIndeed,
  },
  {
    label: "Bluesky",
    href: "https://bsky.app/profile/entangled-logic.bsky.social",
    Icon: SiBluesky,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Entangled-Logic",
    Icon: SiYoutube,
  },
  {
    label: "Reddit",
    href: "https://www.reddit.com/user/Ok-Extreme-2803/",
    Icon: SiReddit,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/houseofreddragon/",
    Icon: SiInstagram,
  },
];

function Footer() {
  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="footer-container">
      <div className="footer-img">
        <img className="footer-banner" src={banner} />
      </div>
      <div className="footer-contact">
        <div className="footer-name">Entangled-Logic Alpha</div>
        <div className="footer-address">202 - 1655 Barclay St.</div>
        <div className="footer-address">Vancouver BC V6G 2Y1</div>
        <div className="footer-address">(604) 910 - 6401</div>
        <div className="footer-address">
          <a
            className="footer-email"
            href="mailto:entangledlogic.alpha@gmail.com"
          >
            entangledlogic.alpha@gmail.com
          </a>
        </div>
      </div>
      <div className="footer-copyright">
        <div className="footer-top" onClick={() => scrollTo("splash")}>
          TOP
        </div>
        <div className="footer-pangeneses">© 2026 Pangeneses</div>
      </div>
      <div className="footer-follow">
        <div className="footer-follow-title">Follow</div>
        <div className="footer-follow-icons">
          {follow.map((item) => (
            <a
              key={item.label}
              className="footer-follow-link"
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
              title={item.label}
            >
              <item.Icon className="footer-follow-ico" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Footer;
