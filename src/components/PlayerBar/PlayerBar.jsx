import React, { useEffect, useState } from "react";
import styles from "./PlayerBar.module.scss";
import { usePlayer } from "../../state/PlayerProvider";
import { fetchSongById } from "../../api/mockApi";

export default function PlayerBar() {
  const { current, playing, togglePlay, next, prev, position, setPosition, volume, setVolume, offline, setOffline } = usePlayer();
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (current) {
        const s = await fetchSongById(current);
        if (mounted) setMeta(s);
      } else setMeta(null);
    })();
    return () => (mounted = false);
  }, [current]);

  function onSeek(e) {
    const v = Number(e.target.value);
    setPosition(v);
  }

  return (
    <div className={styles.playerBar} role="region" aria-label="Playback controls">
      <div className={styles.left}>
        {meta ? (
          <>
            <img src={meta.artworkUrl} alt={`${meta.album} artwork`} />
            <div className={styles.meta}>
              <div className={styles.title}>{meta.title}</div>
              <div className={styles.artist}>{meta.artist}</div>
            </div>
          </>
        ) : (
          <div className={styles.meta}>No track</div>
        )}
      </div>

      <div className={styles.center}>
        <div className={styles.controls}>
          <button onClick={() => prev()} aria-label="Previous">⏮</button>
          <button onClick={() => togglePlay()} aria-label="Play/Pause">{playing ? "⏸" : "▶️"}</button>
          <button onClick={() => next()} aria-label="Next">⏭</button>
        </div>

        <div className={styles.seek}>
          <input
            type="range"
            min="0"
            max="600"
            value={position}
            onChange={onSeek}
            aria-label="Seek"
          />
        </div>
      </div>

      <div className={styles.right}>
        <label className={styles.iconToggle}>
          <input type="checkbox" checked={offline} onChange={(e) => setOffline(e.target.checked)} />
          Offline
        </label>
        <div className={styles.vol}>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Volume"
          />
        </div>
      </div>
    </div>
  );
}
