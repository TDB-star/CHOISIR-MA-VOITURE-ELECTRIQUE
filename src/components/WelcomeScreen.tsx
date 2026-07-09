import styles from "./WelcomeScreen.module.css";

type WelcomeScreenProps = {
  onStart: () => void;
};

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <p className={styles.badge}>Voitures électriques</p>

        <h1 className={styles.title}>
          Choisir ma première voiture électrique
        </h1>

        <p className={styles.subtitle}>
          Un entretien guidé pour trouver une voiture adaptée à votre usage,
          vos trajets et vos vraies priorités.
        </p>

        <button className={styles.button} onClick={onStart}>
          Commencer
        </button>
      </section>
    </main>
  );
}