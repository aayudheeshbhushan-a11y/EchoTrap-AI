import { useRef, useState } from "react";
function Dashboard({ userData, recommendations }) {
  const audioRef = useRef(null);
const [playingIndex, setPlayingIndex] = useState(null);
  return (
    <div className="dashboard-page">

      <h1 className="dashboard-title">
        🤖 AI Discovery Report
      </h1>

      <p className="dashboard-subtitle">
        EchoTrap analyzed your listening intent and generated personalized recommendations.
      </p>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h2>🎧 Listening Profile</h2>

          <p><strong>Mood</strong></p>
          <h3>{userData.mood}</h3>

          <p><strong>Activity</strong></p>
          <h3>{userData.activity}</h3>

          <p><strong>Intent</strong></p>
          <h3>Relax & Discover</h3>
        </div>

        <div className="dashboard-card">
          <h2>🧠 AI Insight</h2>

          <p>
            EchoTrap recommends songs outside your comfort zone based on your listening behaviour.
          </p>

          <h2>91%</h2>
          <h3>Confidence</h3>
        </div>

        <div className="dashboard-card">
          <h2>📈 Comfort Loop</h2>

          <div className="meter">
            <div className="meter-fill"></div>
          </div>

          <h3>High Risk</h3>

          <p>Your listening pattern is highly repetitive.</p>
        </div>

      </div>

      <h2 className="recommendation-title">
        🎵 AI Recommendations
      </h2>

      <div className="recommendation-grid">

        {recommendations.map((song, index) => (

  <div className="recommendation-card" key={index}>

 <img
  src={song.image}
  alt={song.title}
  className="album-cover"
/>

    <h2>{song.title}</h2>

    <h3>{song.artist}</h3>
    <span className="hidden-gem">
  ⭐ Hidden Gem
</span>

    <p>
      <strong>AI Reason:</strong><br />
      {song.reason}
    </p>

    <button
  className="listen-btn"
  onClick={() => {
    if (playingIndex === index) {
      audioRef.current.pause();
      setPlayingIndex(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    audioRef.current = new Audio(song.preview);
    audioRef.current.play();
    setPlayingIndex(index);

    audioRef.current.onended = () => {
      setPlayingIndex(null);
    };
  }}
>
  {playingIndex === index ? "⏸ Pause" : "▶ Listen Preview"}
</button>

  </div>

))}

      </div>

    </div>
  );
}

export default Dashboard;