const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

const sampleSongs = [
  {
    id: "s1",
    title: "Sunrise Over You",
    artist: "The Morning Keys",
    album: "Dawn Sessions",
    duration: 215,
    artworkUrl: "/artwork/dawn.jpg"
  },
  {
    id: "s2",
    title: "Midnight Drive",
    artist: "Cityscape",
    album: "Neon Nights",
    duration: 189,
    artworkUrl: "/artwork/neon.jpg"
  },
  {
    id: "s3",
    title: "Rain On My Window",
    artist: "Acoustic Alley",
    album: "Cozy Evenings",
    duration: 242,
    artworkUrl: "/artwork/cozy.jpg"
  }
];

const sampleAlbums = [
  {
    id: "a1",
    title: "Dawn Sessions",
    artist: "The Morning Keys",
    year: 2024,
    artworkUrl: "/artwork/dawn.jpg",
    tracks: ["s1"]
  },
  {
    id: "a2",
    title: "Neon Nights",
    artist: "Cityscape",
    year: 2023,
    artworkUrl: "/artwork/neon.jpg",
    tracks: ["s2"]
  }
];

const samplePlaylists = [
  {
    id: "p1",
    title: "Chill Vibes",
    author: "system",
    artworkUrl: "/artwork/playlist1.jpg",
    tracks: ["s1", "s3"]
  }
];

let userLibrary = {
  likedSongs: ["s1"],
  followedArtists: ["The Morning Keys"],
  playlists: [
    {
      id: "u1",
      title: "My Favs",
      tracks: ["s1", "s2"]
    }
  ],
  offlineCache: ["s1"]
};

export async function fetchSongs() {
  await delay(250);
  return sampleSongs;
}

export async function fetchAlbums() {
  await delay(250);
  return sampleAlbums;
}

export async function fetchPlaylists() {
  await delay(200);
  return samplePlaylists;
}

export async function fetchSongById(id) {
  await delay(150);
  return sampleSongs.find((s) => s.id === id);
}

export async function search(query) {
  await delay(180);
  const q = query.toLowerCase();
  return {
    songs: sampleSongs.filter((s) => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)),
    albums: sampleAlbums.filter((a) => a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q)),
    artists: Array.from(new Set(sampleSongs.filter((s) => s.artist.toLowerCase().includes(q)).map((s) => s.artist))),
    playlists: samplePlaylists.filter((p) => p.title.toLowerCase().includes(q))
  };
}

export async function fetchUserLibrary() {
  await delay(120);
  return userLibrary;
}

export async function toggleLikeSong(songId) {
  await delay(80);
  const idx = userLibrary.likedSongs.indexOf(songId);
  if (idx === -1) userLibrary.likedSongs.push(songId);
  else userLibrary.likedSongs.splice(idx, 1);
  return userLibrary.likedSongs;
}

export async function toggleFollowArtist(artistName) {
  await delay(80);
  const idx = userLibrary.followedArtists.indexOf(artistName);
  if (idx === -1) userLibrary.followedArtists.push(artistName);
  else userLibrary.followedArtists.splice(idx, 1);
  return userLibrary.followedArtists;
}

export async function addTrackToPlaylist(playlistId, trackId) {
  await delay(100);
  const pl = userLibrary.playlists.find((p) => p.id === playlistId);
  if (pl && !pl.tracks.includes(trackId)) pl.tracks.push(trackId);
  return pl;
}
