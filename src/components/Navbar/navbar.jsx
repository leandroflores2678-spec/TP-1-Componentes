import styles from "./navbar.module.css";

function Navbar({ titulo, links }) {
  return (
    <nav className={styles.navbar}>
      <h1 className={styles.navTitle}>{titulo}</h1>
      <ul className={styles.navList}>
        {links.map((link, index) => (
          <li key={index} className={styles.navItem}>
            <a href="#">{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;