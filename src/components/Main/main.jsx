import styles from "./main.module.css";
function Main({ titulo, descripcion, items }) {
    return (
        <main className={styles.main}>
            <h2 className={styles.mainTitle}>{titulo}</h2>
            <p className={styles.mainDescription}>{descripcion}</p>
            <ul className={styles.mainList}>
                {items.map((item, index) => (
                    <li key={index} className={styles.mainItem}>
                        {item}
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default Main;