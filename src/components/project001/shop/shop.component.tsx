import styles from "./shop.component.module.css";
import Frame from "../../widgets/frame/frame.component";

import shop from "../../../assets/project001/project 001-shop.webp";

const skills = [
  {
    title: "Shop",
    text: "The shop is a grid of listing cards. Shoppers pick a department in the side list (fashion, fragrance and the rest) and the grid fills with that department's listings. Clicking a card opens its sale page.",
  },
  {
    title: "Sale Page",
    text: "Each listing has its own page: department, title, description and date on the left, an image and video viewer with paging and fullscreen in the centre, and the purchase panel on the right. Back returns to the grid in the same department, and Link copies the listing's URL for sharing.",
  },
  {
    title: "Listing Editor",
    text: "Creators write listings in an editor built like the photo editor, with image and video tabs, title, description and department. A listing can be published or kept as a draft. Drafts are visible only to their creator, marked in red, and New clears the editor for the next item without leaving it.",
  },
  {
    title: "One Document Model",
    text: "Listings are stored as the same document type as articles, galleries and streams, tagged with a shop heading and a department. The server needed no new routes, and listings get deep links, media cleanup and the site's navigation for free.",
  },
  {
    title: "Navigation",
    text: "Grid, sale page and editor connect in a loop. Saving a listing opens its sale page with the side list positioned at its department, deleting returns to the shop, and Back from a sale page restores the grid exactly where the shopper left it.",
  },
  {
    title: "Payments",
    text: "The purchase panel is in place on every sale page, ready for checkout. Payment processing is being added next, with pricing stored on each listing.",
  },
];
function Shop() {
  return (
    <div className={styles["shop-container"]}>
      <div className={styles["shop-frame"]}>
        <div className="zoomable">
          <img
            className={styles["shop-img"]}
            src={shop}
            onClick={(e) => e.currentTarget.requestFullscreen()}
          />
        </div>
      </div>
      <div className={styles["shop-body"]}>
        <Frame />
        <div className={styles["shop-skills"]}>
          {skills.map((skill) => (
            <div key={skill.title} className={styles["shop-skill"]}>
              <div className={styles["shop-skill-title"]}>{skill.title}</div>
              <div className={styles["shop-skill-text"]}>{skill.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Shop;
