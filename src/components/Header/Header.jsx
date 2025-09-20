import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Header.module.scss";

export default function Header() {
  const navigate = useNavigate();
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <button
          className={styles.logo}
          onClick={() => navigate("/")}
          aria-label="Go to home"
        >
          ♫ MusicStream
        </button>
      </div>
      <nav className={styles.nav}>
        <Link to="/search">Search</Link>
        <Link to="/">Discover</Link>
        <Link to="/profile">Library</Link>
      </nav>
      <div className={styles.right}>
        <Link to="/profile" aria-label="Open profile">Profile</Link>
      </div>
    </header>
  );
}
