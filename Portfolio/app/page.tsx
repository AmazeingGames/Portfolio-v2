import Image from "next/image";
import "./globals.css";
import styles from "./page.module.css";

export default function Home() {
  return (
    // This is a comment
    <main className={styles.main}>
      <h1 className={styles.title}>Portfolio coming soon ✨ </h1>
      <Image 
        src="/images/kitty.jpg" 
        alt="Kitty failed to load" 
        title="Kitty"
        width={300}
        height={300}
        />
      <h2> This is the second header </h2>
      <p className={styles.paragraph}> This is a paragraph </p>
    </main>
)}

