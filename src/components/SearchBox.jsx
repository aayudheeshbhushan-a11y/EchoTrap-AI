import { useState } from "react";

function SearchBox({ onSearch }) {
  const [mood, setMood] = useState("");

  const quickPrompts = [
    "😊 I'm feeling nostalgic",
    "🌧 It's raining outside",
    "🚗 Late-night drive",
    "📚 Studying for exams",
    "💪 Workout motivation",
    "😌 Need relaxing music"
  ];

  return (
    <div className="search-box">

      <h2 className="search-heading">
  Describe your listening intent
</h2>

      <p className="search-text">
        Tell EchoTrap how you're feeling, what you're doing,
        or choose one of the quick prompts below.
      </p>

      <div className="prompt-box">

        <input
          type="text"
          placeholder="Example: I'm working late and need calm focus music..."
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        />

        <button onClick={() => onSearch(mood)}>
          ✨ Start AI Discovery
        </button>

      </div>

      <div className="quick-prompts">

        {quickPrompts.map((prompt, index) => (
          <button
            key={index}
            className="chip"
            onClick={() => setMood(prompt)}
          >
            {prompt}
          </button>
        ))}

      </div>

    </div>
  );
}

export default SearchBox;