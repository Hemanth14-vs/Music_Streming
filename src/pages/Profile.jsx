import React, { useEffect, useState } from "react";
import { fetchUserLibrary, fetchSongs } from "../api/mockApi";
import TrackRow from "../components/TrackRow/TrackRow";
import styles from "../styles/layout.module.scss";

export default function Profile() {
  const [library, setLibrary] = useState(null);
  const [allSongs, setAllSongs] = useState([]);

  useEffect(() => {
    (async () => {
      setLibrary(await fetchUserLibrary());
      setAllSongs(await fetchSongs());
    })();
  }, []);

  if (!library) return <div className={styles.container}><p>Loading...</p></div>;

  const saved = allSongs.filter(s => library.likedSongs.includes(s.id));
  return (
    <div className={styles.container}>
      <h2>Your Library</h2>
      <section>
        <h3>Saved songs</h3>
        <div role="list">{saved.map(s => <TrackRow key={s.id} track={s} />)}</div>
      </section>

      <section>
        <h3>Playlists</h3>
        <ul>
          {library.playlists.map((p) => <li key={p.id}>{p.title} ({p.tracks.length} tracks)</li>)}
        </ul>
      </section>

      <section>
        <h3>Downloads (offline)</h3>
        <ul>{library.offlineCache.map(id => <li key={id}>{id}</li>)}</ul>
      </section>
    </div>
  );
}
