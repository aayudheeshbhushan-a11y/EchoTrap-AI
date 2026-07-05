function Recommendation({ title, artist, reason }) {
  return (
    <div className="recommendation-card">
      <h2>🎵 {title}</h2>

      <h3>{artist}</h3>

      <p>
        <strong>AI Reason:</strong> {reason}
      </p>
    </div>
  );
}

export default Recommendation;