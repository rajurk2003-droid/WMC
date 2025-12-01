import { useEffect, useState } from "react";
import "./HomePage.css";

function HomePage() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hours = new Date().getHours();

    if (hours < 12) setGreeting("Good Morning");
    else if (hours < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  return (
    <div className="home-container">
      <div className="glow"></div>

      <h1 className="title">
        Welcome to <span>ScanDR</span>
      </h1>

      <p className="greet">{greeting}, User 👋</p>

      <p className="subtitle">
        Your personal AI assistant that identifies objects, places, and things —
        and explains them with voice.
      </p>

      <button className="start-btn">Start Scanning 🚀</button>
    </div>
  );
}

export default HomePage;
