import styles from "./footer.component.module.css";
import banner from "../../../assets/Footer Banner.webp";

import {
  SiIndeed,
  SiBluesky,
  SiYoutube,
  SiReddit,
  SiInstagram,
  SiFacebook,
} from "react-icons/si";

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
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597810344731",
    Icon: SiFacebook,
  },
];

function Footer() {
  function scrollToTop(e: React.MouseEvent<HTMLElement>) {
    let el: HTMLElement | null = e.currentTarget.parentElement;
    while (el) {
      const overflow = getComputedStyle(el).overflowY;
      if (
        (overflow === "auto" || overflow === "scroll") &&
        el.scrollHeight > el.clientHeight
      )
        break;
      el = el.parentElement;
    }
    el?.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className={styles["footer-container"]}>
      <div className={styles["footer-img"]}>
        <img className={styles["footer-banner"]} src={banner} />
      </div>
      <div className={styles["footer-contact"]}>
        <div className={styles["footer-name"]}>Entangled-Logic Alpha</div>
        <div className={styles["footer-address"]}>202 - 1655 Barclay St.</div>
        <div className={styles["footer-address"]}>Vancouver BC V6G 2Y1</div>
        <div className={styles["footer-address"]}>(604) 910 - 6401</div>
        <div className={styles["footer-address"]}>
          <a
            className={styles["footer-email"]}
            href="mailto:entangledlogic.alpha@gmail.com"
          >
            entangledlogic.alpha@gmail.com
          </a>
        </div>
      </div>
      <div className={styles["footer-copyright"]}>
        <div className={styles["footer-top"]} onClick={scrollToTop}>
          TOP
        </div>
        <div className={styles["footer-pangeneses"]}>© 2026 Pangeneses</div>
      </div>
      <div className={styles["footer-follow"]}>
        <div className={styles["footer-follow-title"]}>Follow</div>
        <div className={styles["footer-follow-icons"]}>
          {follow.map((item) => (
            <a
              key={item.label}
              className={styles["footer-follow-link"]}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
              title={item.label}
            >
              <item.Icon className={styles["footer-follow-ico"]} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Footer;
