import { useState } from "react";
import "./App.css";

export default function App() {
  const [text, setText] = useState(
    "Good morning everyone, and thank you for being here today."
  );
  const [volume, setVolume] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [speaker, setSpeaker] = useState(0);
  const [audioUrl, setAudioUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  async function speak() {
    setLoading(true);

    const res = await fetch("http://localhost:8000/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        volume,
        speed,
        speaker_id: speaker,
      }),
    });

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    setAudioUrl(url);

    setLoading(false);
  }

  return (
  <div className="app-bg">
    <div className="glass-card">
      <div className="header">
        <div className="logo">🎙</div>
        <div>
          <h1>Pocket TTS</h1>
          <p>Fast • Local • AI Voice Engine</p>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to synthesize speech..."
      />

      <div className="controls">
        <div className="control">
          <label>🔊 Volume <span>{volume}</span></label>
          <input
            type="range"
            min="0.2"
            max="3"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </div>

        <div className="control">
          <label>🎚 Speed <span>{speed}</span></label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>

        <div className="control">
          <label>👤 Speaker</label>
          <select
            value={speaker}
            onChange={(e) => setSpeaker(Number(e.target.value))}
          >
            <option value={0}>Male – Calm</option>
            <option value={1}>Female – Soft</option>
            <option value={2}>Male – Strong</option>
            <option value={3}>Female – Clear</option>
            <option value={4}>Neutral</option>
          </select>
        </div>
      </div>

      <button
        className={`speak-btn ${loading ? "loading" : ""}`}
        onClick={speak}
        disabled={loading}
      >
        {loading ? "Generating Voice..." : "▶ Speak"}
      </button>

      {audioUrl && (
        <div className="audio-box">
          <audio controls src={audioUrl} autoPlay />
        </div>
      )}

      <div className="footer">
        Built with FastAPI  • React
      </div>
    </div>
  </div>
);

}
