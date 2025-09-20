import React, { useEffect, useState } from "react";
import { fetchPlaylists, fetchAlbums, fetchSongs } from "../api/mockApi";
import PlaylistCard from "../components/PlaylistCard/PlaylistCard";
import GenreCard from "../components/GenreCard/GenreCard";
import TrackRow from "../components/TrackRow/TrackRow";
import styles from "../styles/layout.module.scss";

export default function Home() {
  const [playlists, setPlaylists] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    (async () => {
      setPlaylists(await fetchPlaylists());
      setAlbums(await fetchAlbums());
      setSongs(await fetchSongs());
    })();
  }, []);

  const genres = ["Pop", "Indie", "Electronic", "Classical", "Hip-Hop", "Ambient"];

  return (
    <div className={styles.container}>
      <section>
        <h2>Discover</h2>
        <div className={styles.carousel}>
          {albums.map((a) => (
            <div key={a.id} className={styles.heroCard}>
              <img src={a.artworkUrl} alt={a.title} />
              <div className={styles.heroLabel}>{a.title}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Genres</h3>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 }}>
          {genres.map((g) => <GenreCard key={g} genre={g} />)}
        </div>
      </section>

      <section>
        <h3>Curated playlists</h3>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 }}>
          {playlists.map((p) => <PlaylistCard key={p.id} playlist={p} />)}
        </div>
      </section>

      <section>
        <h3>For you</h3>
        <div role="list">
          {songs.map((s) => <TrackRow key={s.id} track={s} />)}
        </div>
      </section>
    </div>
  );
}
