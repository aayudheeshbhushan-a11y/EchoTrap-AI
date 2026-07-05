import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBox from "./components/SearchBox";
import Dashboard from "./components/Dashboard";

import midnightcity from "./assets/image/midnightcity.jpg";
import nightwemet from "./assets/image/nightwemet.jpg";
import nightchanges from "./assets/image/nightchanges.jpg";
import ThinkingScreen from "./components/ThinkingScreen";
function App() {
  const [screen, setScreen] = useState("home");
  const [loading, setLoading] = useState(false);

  const [userData, setUserData] = useState({
    mood: "",
    activity: "",
  });
  const recommendations = [

 {
  title: "Midnight City",
  artist: "M83",
  reason: "Perfect for lonely late-night drives.",
  image: midnightcity,
  preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
},
{
  title: "The Night We Met",
  artist: "Lord Huron",
  reason: "Matches nostalgic memories.",
  image: nightwemet,
  preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
},
{
  title: "Night Changes",
  artist: "One Direction",
  reason: "Ideal for reflective evenings.",
  image: nightchanges,
  preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
}
];
  function handleSearch(userMood) {
    setUserData((prev) => ({
      ...prev,
      mood: userMood,
    }));

    setScreen("activity");
  }

  function selectActivity(activity) {
    setUserData((prev) => ({
      ...prev,
      activity,
    }));

    setScreen("thinking");

    setTimeout(() => {
      setScreen("dashboard");
    }, 3000);
  }

  return (
    <div className="app">
      <Navbar />

      {screen === "home" && (
        <>
          <Hero />
          <SearchBox onSearch={handleSearch} />
        </>
      )}

      {screen === "activity" && (
        <div className="activity-screen">
          <h1>What are you doing right now?</h1>

          <div className="activity-buttons">
            <button onClick={() => selectActivity("Working")}>
              💻 Working
            </button>

            <button onClick={() => selectActivity("Driving")}>
              🚗 Driving
            </button>

            <button onClick={() => selectActivity("Gym")}>
              🏋️ Gym
            </button>

            <button onClick={() => selectActivity("Studying")}>
              📚 Studying
            </button>
          </div>
        </div>
      )}

      {screen === "thinking" && (
        <div className="thinking-screen">
          <div className="ai-loader">
           <h1>
  <span className="robot">🤖</span> EchoTrap AI
</h1>

            <h2>Analyzing your listening intent...</h2>

            <div className="loading-card">
              <p>✅ Reading your mood</p>
              <p>✅ Understanding your activity</p>
              <p>✅ Detecting emotional context</p>
              <p>✅ Breaking your Comfort Loop</p>
              <p>✅ Finding hidden artists</p>
            </div>

            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>

            <p className="loading-text">
              Generating personalized recommendations...
            </p>
          </div>
        </div>
      )}

      {screen === "dashboard" && (
        <Dashboard
          userData={userData}
          recommendations={recommendations}
        />
      )}
    </div>
  );
}

export default App;