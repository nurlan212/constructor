import ConstructorForm from "./_components/constructorForm/constructorForm";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <ConstructorForm />
      </main>
    </div>
  );
}
