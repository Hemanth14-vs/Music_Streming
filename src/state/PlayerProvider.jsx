import React, { createContext, useContext, useState, useEffect } from "react";
import PropTypes from "prop-types";
import { fetchSongs } from "../api/mockApi";

const PlayerContext = createContext();

export function usePlayer() {
  return useContext(PlayerContext);
}

export function PlayerProvider({ children }) {
  const [queue, setQueue] = useState([]);
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    (async () => {
      const songs = await fetchSongs();
      setQueue(songs.map((s) => s.id));
      if (!current && songs[0]) setCurrent(songs[0].id);
    })();
  }, []);

  useEffect(() => {
    let tid;
    if (playing) {
      tid = setInterval(() => setPosition((p) => p + 1), 1000);
    }
    return () => clearInterval(tid);
  }, [playing]);

  useEffect(() => {
    if (position > 600) {
      next();
    }
  }, [position]);

  function playSong(id) {
    setCurrent(id);
    setPosition(0);
    setPlaying(true);
  }

  function togglePlay() {
    setPlaying((p) => !p);
  }

  function next() {
    const i = queue.indexOf(current);
    if (shuffle) {
      const nextIndex = Math.floor(Math.random() * Math.max(1, queue.length));
      setCurrent(queue[nextIndex]);
    } else {
      const nextIndex = i < 0 ? 0 : (i + 1) % queue.length;
      setCurrent(queue[nextIndex]);
    }
    setPosition(0);
  }

  function prev() {
    const i = queue.indexOf(current);
    const prevIndex = i <= 0 ? queue.length - 1 : i - 1;
    setCurrent(queue[prevIndex]);
    setPosition(0);
  }

  const value = {
    queue,
    setQueue,
    current,
    setCurrent,
    playing,
    togglePlay,
    playSong,
    next,
    prev,
    position,
    setPosition,
    shuffle,
    setShuffle,
    repeat,
    setRepeat,
    volume,
    setVolume,
    offline,
    setOffline
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

PlayerProvider.propTypes = {
  children: PropTypes.node
};
