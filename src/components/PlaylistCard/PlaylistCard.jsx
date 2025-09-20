import React from "react";
import PropTypes from "prop-types";
import styles from "./PlaylistCard.module.scss";
import { useNavigate } from "react-router-dom";

export default function PlaylistCard({ playlist }) {
  const navigate = useNavigate();
  return (
    <div className={styles.card} onClick={() => navigate(`/playlist/${playlist.id}`)} role="button" tabIndex={0}>
      <img src={playlist.artworkUrl} alt={`${playlist.title} artwork`} />
      <div className={styles.info}>
        <div className={styles.title}>{playlist.title}</div>
        <div className={styles.sub}>{playlist.author}</div>
      </div>
    </div>
  );
}

PlaylistCard.propTypes = {
  playlist: PropTypes.object.isRequired
};
