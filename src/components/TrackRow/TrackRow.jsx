import React from "react";
import PropTypes from "prop-types";
import styles from "./TrackRow.module.scss";
import { usePlayer } from "../../state/PlayerProvider";
import { toggleLikeSong } from "../../api/mockApi";

export default function TrackRow({ track }) {
  const { current, playSong } = usePlayer();
  const isCurrent = current === track.id;
  const [liked, setLiked] = React.useState(false);

  async function onLike() {
    setLiked((l) => !l);
    await toggleLikeSong(track.id);
  }

  return (
    <div className={styles.row} role="listitem" tabIndex={0}>
      <div className={styles.index}>{isCurrent ? "▶" : ""}</div>
      <div className={styles.main} onDoubleClick={() => playSong(track.id)}>
        <div className={styles.title}>{track.title}</div>
        <div className={styles.meta}>{track.artist} • {track.album}</div>
      </div>
      <div className={styles.actions}>
        <button onClick={onLike} aria-label="Like track">{liked ? "♥" : "♡"}</button>
        <div className={styles.duration}>{Math.floor(track.duration / 60)}:{("0"+(track.duration%60)).slice(-2)}</div>
      </div>
    </div>
  );
}

TrackRow.propTypes = {
  track: PropTypes.object.isRequired
};
