import styles from "./QuestionScreen.module.css";

export default function QuestionScreen() {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <p className={styles.step}>Question 1 sur 5</p>

        <h1 className={styles.title}>Quel est votre budget ?</h1>

        <div className={styles.answers}>
          <button>Moins de 20 000 €</button>
          <button>20 000 € - 30 000 €</button>
          <button>30 000 € - 40 000 €</button>
          <button>Plus de 40 000 €</button>
        </div>
      </section>
    </main>
  );
}
    