import React, { useEffect, useState } from "react";
import { fetchSongs, toggleFollowArtist, fetchAlbums } from "../api/mockApi";
import TrackRow from "../components/TrackRow/TrackRow";
import { useParams } from "react-router-dom";
import styles from "../styles/layout.module.scss";

export default function Artist() {
  const { id } = useParams();
  const [tracks, setTracks] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    (async () => {
      const all = await fetchSongs();
      const t = all.filter((s) => s.artist === id);
      setTracks(t);
      const albs = await fetchAlbums();
      setAlbums(albs.filter((a) => a.artist === id));
    })();
  }, [id]);

  async function toggleFollow() {
    await toggleFollowArtist(id);
    setIsFollowing((f) => !f);
  }

  return (
    <div className={styles.container}>
      <h2>{id}</h2>
      <button onClick={toggleFollow}>{isFollowing ? "Following" : "Follow"}</button>
      <section>
        <h3>Top tracks</h3>
        {tracks.map((t) => <TrackRow key={t.id} track={t} />)}
      </section>
      <section>
        <h3>Albums</h3>
        <ul>{albums.map(a => <li key={a.id}>{a.title}</li>)}</ul>
      </section>
    </div>
  );
}
