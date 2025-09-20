import React from "react";
import PropTypes from "prop-types";
import styles from "./GenreCard.module.scss";

export default function GenreCard({ genre }) {
  return (
    <div className={styles.card} role="button" tabIndex={0}>
      <div className={styles.title}>{genre}</div>
    </div>
  );
}

GenreCard.propTypes = {
  genre: PropTypes.string.isRequired
};
