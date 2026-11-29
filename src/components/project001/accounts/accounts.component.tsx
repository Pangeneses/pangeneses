import styles from "./accounts.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import accounts from "../../../assets/project001/project 001-account.webp";

const skills = [
  {
    title: "One Account Everywhere",
    text: "Sign-in runs on its own server, separate from every site. It was built that way so one account works across all of Pangeneses: House of Red Dragon, pangeneses.com and the rest all sign in through the same service, and only accounts and avatars are shared between them.",
  },
  {
    title: "Authorization Server",
    text: "The server is written in Fastify, with schema-validated routes for login, account creation, profile updates and public profiles. Its CORS list names each Pangeneses domain explicitly, so only the family's own sites can call it.",
  },
  {
    title: "Password Security",
    text: "Passwords are hashed with bcrypt before they're stored and are only ever posted at sign-in. Every user record goes through a single function that strips the password before anything is sent back, so no response can leak one. Older accounts are upgraded to a hash automatically the next time they sign in.",
  },
  {
    title: "Roles",
    text: "Each account carries a role — active user, creator, admin — and the server checks it before protected actions. Creators get the editing tools, the broadcast page and the shop editor; everyone else browses, watches and chats.",
  },
  {
    title: "Sign-In Flow",
    text: "The sign-in panel opens over whatever page the visitor is on, so signing in or creating an account never loses their place. If a session expires, the app catches the server's refusal and reopens the panel automatically, and pages that need an account are guarded at the route.",
  },
  {
    title: "Guest Sharing",
    text: "Content can be shared with people who don't have an account. A share link carries a token naming the page and item, so a guest can open that one piece without signing in, while the rest of the site still needs an account.",
  },
];

function Accounts() {
  return (
    <div className={styles["accounts-container"]}>
      <div className={styles["accounts-frame"]}>
        <div className="zoomable">
        <img
          className={styles["accounts-img"]}
          src={accounts}
          onClick={(e) => e.currentTarget.requestFullscreen()}
        />
        </div>
      </div>
      <div className={styles["accounts-body"]}>
        <Frame />
        <div className={styles["accounts-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["accounts-skill"]}>
              <div className={styles["accounts-skill-title"]}>
                {skill.title}
              </div>
              <div className={styles["accounts-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Accounts;
