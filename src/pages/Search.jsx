import React, { useState } from "react";
import { search } from "../api/mockApi";
import SearchResults from "../components/SearchResults/SearchResults";
import styles from "../styles/layout.module.scss";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);

  async function onChange(e) {
    const q = e.target.value;
    setQuery(q);
    if (q.length >= 1) {
      const res = await search(q);
      setResults(res);
    } else {
      setResults(null);
    }
  }

  function onKey(e) {
    if (e.key === "Enter") {
    }
  }

  return (
    <div className={styles.container}>
      <h2>Search</h2>
      <input
        type="search"
        placeholder="Search songs, artists, albums, playlists..."
        value={query}
        onChange={onChange}
        onKeyDown={onKey}
        aria-label="Search"
        style={{ padding: 8, width: "100%", marginBottom: 12 }}
      />
      <SearchResults results={results || { songs: [], albums: [], artists: [], playlists: [] }} />
    </div>
  );
}
