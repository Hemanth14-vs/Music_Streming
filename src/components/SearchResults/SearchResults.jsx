import React from "react";
import PropTypes from "prop-types";
import styles from "./SearchResults.module.scss";
import TrackRow from "../TrackRow/TrackRow";

export default function SearchResults({ results }) {
  if (!results) return null;
  return (
    <div className={styles.results}>
      <section>
        <h3>Songs</h3>
        <div role="list">
          {results.songs.map((s) => (
            <TrackRow key={s.id} track={s} />
          ))}
        </div>
      </section>

      <section>
        <h3>Albums</h3>
        <ul>
          {results.albums.map((a) => (
            <li key={a.id}>{a.title} — {a.artist}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Artists</h3>
        <ul>
          {results.artists.map((ar) => <li key={ar}>{ar}</li>)}
        </ul>
      </section>

      <section>
        <h3>Playlists</h3>
        <ul>
          {results.playlists.map((p) => <li key={p.id}>{p.title}</li>)}
        </ul>
      </section>
    </div>
  );
}

SearchResults.propTypes = {
  results: PropTypes.object
};
