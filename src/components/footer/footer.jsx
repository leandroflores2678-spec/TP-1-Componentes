import styles from "./footer.module.css";

function Footer({ texto, anio }) {
  return (
    <footer className={styles.footer}>
      <p className={styles.texto}>{texto}</p>
      <p className={styles.anio}>{anio}</p>
    </footer>
  );
}

export default Footer;
