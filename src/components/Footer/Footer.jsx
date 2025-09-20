import React from "react";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div>© {new Date().getFullYear()} MusicStreamer</div>
      <div className={styles.small}>Made with ♥ — demo UI</div>
    </footer>
  );
}
