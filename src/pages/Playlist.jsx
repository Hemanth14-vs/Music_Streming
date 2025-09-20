import React, { useEffect, useState } from "react";
import { fetchPlaylists, fetchSongs, addTrackToPlaylist } from "../api/mockApi";
import TrackRow from "../components/TrackRow/TrackRow";
import { useParams } from "react-router-dom";
import Modal from "../components/Modal/Modal";
import styles from "../styles/layout.module.scss";

export default function Playlist() {
  const { id } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [allSongs, setAllSongs] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    (async () => {
      const pls = await fetchPlaylists();
      setPlaylist(pls.find((p) => p.id === id));
      const songs = await fetchSongs();
      setAllSongs(songs);
    })();
  }, [id]);

  useEffect(() => {
    if (playlist && allSongs.length) {
      setTracks(allSongs.filter((s) => playlist.tracks.includes(s.id)));
    }
  }, [playlist, allSongs]);

  async function add(trackId) {
    await addTrackToPlaylist(playlist.id, trackId);
    setPlaylist((p) => ({ ...p, tracks: [...p.tracks, trackId] }));
    setShowAddModal(false);
  }

  if (!playlist) return <div className={styles.container}><p>Playlist not found</p></div>;

  return (
    <div className={styles.container}>
      <h2>{playlist.title}</h2>
      <div style={{ display: "flex", gap: 12 }}>
        <img src={playlist.artworkUrl} alt={playlist.title} style={{ width: 160, height: 160 }} />
        <div>
          <p>By: {playlist.author}</p>
          <button onClick={() => setShowAddModal(true)}>Add track</button>
          <button onClick={() => alert("Rename not implemented - demo only")}>Rename</button>
        </div>
      </div>

      <section>
        <h3>Tracks</h3>
        <div role="list">
          {tracks.map((t) => <TrackRow key={t.id} track={t} />)}
        </div>
      </section>

      <Modal visible={showAddModal} title="Add track to playlist" onClose={() => setShowAddModal(false)}>
        <ul>
          {allSongs.filter(s => !playlist.tracks.includes(s.id)).map(s => (
            <li key={s.id} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0" }}>
              <span>{s.title} — {s.artist}</span>
              <button onClick={() => add(s.id)}>Add</button>
            </li>
          ))}
        </ul>
      </Modal>
    </div>
  );
}
