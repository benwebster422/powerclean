import Image from "next/image";
import styles from "./Logo.module.css";

export function Logo() {
  return (
    <a className={styles.badge} href="#" aria-label="Powerclean home">
      <Image
        className={styles.image}
        src="/pclogo.png"
        alt="Powerclean exterior cleaning services"
        width={1024}
        height={1536}
        priority
      />
    </a>
  );
}
