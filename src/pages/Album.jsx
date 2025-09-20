import React, { useEffect, useState } from "react";
import { fetchAlbums, fetchSongs } from "../api/mockApi";
import TrackRow from "../components/TrackRow/TrackRow";
import { useParams } from "react-router-dom";
import styles from "../styles/layout.module.scss";

export default function Album() {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    (async () => {
      const albums = await fetchAlbums();
      const a = albums.find((x) => x.id === id);
      setAlbum(a);
      const allSongs = await fetchSongs();
      if (a) setTracks(allSongs.filter((s) => a.tracks.includes(s.id)));
    })();
  }, [id]);

  if (!album) return <div className={styles.container}><p>Album not found</p></div>;

  return (
    <div className={styles.container}>
      <h2>{album.title}</h2>
      <div style={{ display: "flex", gap: 16 }}>
        <img src={album.artworkUrl} alt={album.title} style={{ width: 200, height: 200, objectFit: "cover", borderRadius: 8 }} />
        <div>
          <p>Artist: {album.artist}</p>
          <p>Year: {album.year}</p>
        </div>
      </div>

      <section>
        <h3>Tracks</h3>
        <div role="list">
          {tracks.map((t) => <TrackRow key={t.id} track={t} />)}
        </div>
      </section>
    </div>
  );
}
