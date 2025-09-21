import './App.css';
import Axios from 'axios';
import { useState } from 'react';

function App() {
  const [artist, setArtist] = useState("");
  const [song, setSong] = useState("");
  const [lyrics, setLyrics] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function searchLyrics() {
    if (artist.trim() === "" || song.trim() === "") {
      setError("Please enter both artist and song name.");
      return;
    }

    setLoading(true);
    setError("");
    setLyrics("");

    Axios.get(`https://api.lyrics.ovh/v1/${artist.trim()}/${song.trim()}`)
      .then((res) => {
        setLyrics(res.data.lyrics);
        setLoading(false);
      })
      .catch((err) => {
        setError("Lyrics not found. Please check the artist or song name.");
        setLoading(false);
      });
  }

  return (
    <div className="App">
      <h1>🎵 Lyrics Finder 🎶</h1>

      <input
        className="inp"
        type="text"
        placeholder="Artist name"
        onChange={(e) => setArtist(e.target.value)}
      />
      <input
        className="inp"
        type="text"
        placeholder="Song name"
        onChange={(e) => setSong(e.target.value)}
      />
      <button className="btn" onClick={searchLyrics}>
        🔍 Search
      </button>

      <hr />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <pre>{lyrics}</pre>
    </div>
  );
}

export default App;
