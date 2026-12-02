import { useEffect, useRef, useState } from "react";
import {
  Heart,
  X,
  MessageCircle,
  Home,
  Compass,
  Users,
  MapPin,
  RotateCcw
} from "lucide-react";
import "./App.css";

const API_URL = "http://localhost:5000";

function App() {
  const [activeTab, setActiveTab] = useState("discover");
  const [profiles, setProfiles] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentMatch, setCurrentMatch] = useState(null);
  const [swiping, setSwiping] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState("");
  const dragStartX = useRef(0);
  
  // Load discover feed
  const loadFeed = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/feed`);
      const data = await response.json();

      if (data.success) {
        setProfiles(data.profiles);
      }
    } catch (error) {
      console.error("Feed loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Load mutual matches
  const loadMatches = async () => {
    try {
      const response = await fetch(`${API_URL}/matches`);
      const data = await response.json();

      if (data.success) {
        setMatches(data.matches);
      }
    } catch (error) {
      console.error("Matches loading error:", error);
    }
  };

  useEffect(() => {
    loadFeed();
    loadMatches();
  }, []);

  // Like or pass a profile
  const handleSwipe = async (action) => {
    if (!profiles.length || swiping) return;

    const profile = profiles[0];

    try {
      setSwiping(true);

      const response = await fetch(`${API_URL}/swipe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          profileId: profile.id,
          action
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Swipe failed");
      }

      setProfiles((previous) =>
        previous.filter((item) => item.id !== profile.id)
      );
      setDragX(0);
      setSwipeDirection("");
      if (data.matched) {
        setCurrentMatch(data.match);
        await loadMatches();
      }
    } catch (error) {
      console.error("Swipe error:", error);
      alert(error.message);
    } finally {
      setSwiping(false);
    }
  };
  // Animate profile when using Like or Pass buttons
const handleButtonSwipe = (action) => {
  if (!profiles.length || swiping) return;

  setSwiping(true);
  setSwipeDirection(action === "like" ? "right" : "left");
  setDragX(action === "like" ? window.innerWidth : -window.innerWidth);

  setTimeout(() => {
    setSwiping(false);
    handleSwipe(action);
  }, 300);
};
// Start dragging the profile card
const handlePointerDown = (event) => {
  if (swiping) return;

  event.currentTarget.setPointerCapture(event.pointerId);

  dragStartX.current = event.clientX;
  setIsDragging(true);
};

// Move the profile card horizontally
const handlePointerMove = (event) => {
  if (!isDragging) return;

  const distance = event.clientX - dragStartX.current;

  setDragX(distance);

  if (distance > 50) {
    setSwipeDirection("right");
  } else if (distance < -50) {
    setSwipeDirection("left");
  } else {
    setSwipeDirection("");
  }
};

// Complete or cancel the swipe
const handlePointerUp = () => {
  if (!isDragging) return;

  setIsDragging(false);

  if (dragX > 100) {
    setDragX(window.innerWidth);
    handleSwipe("like");
  } else if (dragX < -100) {
    setDragX(-window.innerWidth);
    handleSwipe("pass");
  } else {
    setDragX(0);
  }

  setSwipeDirection("");
};
  const activeProfile = profiles[0];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">c</span>
          <span>coy</span>
        </div>

        <div className="header-actions">
          <button
            className="match-count"
            onClick={() => setActiveTab("matches")}
          >
            <Heart size={17} />
            <span>{matches.length}</span>
          </button>
          <div className="avatar">S</div>
        </div>
      </header>

      <main className="main-content">
        <nav className="sidebar">
          <button
            className={activeTab === "home" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveTab("home")}
          >
            <Home size={20} />
            Home
          </button>

          <button
            className={
              activeTab === "discover" ? "nav-item active" : "nav-item"
            }
            onClick={() => setActiveTab("discover")}
          >
            <Compass size={20} />
            Discover
          </button>

          <button
            className={
              activeTab === "matches" ? "nav-item active" : "nav-item"
            }
            onClick={() => setActiveTab("matches")}
          >
            <Users size={20} />
            Matches
            {matches.length > 0 && (
              <span className="nav-count">{matches.length}</span>
            )}
          </button>
        </nav>

        <section className="page-content">
          {activeTab === "home" && (
            <div className="placeholder">
              <Home size={42} />
              <h2>Welcome to Coy</h2>
              <p>Your home dashboard is coming soon.</p>
              <button onClick={() => setActiveTab("discover")}>
                Explore Discover
              </button>
            </div>
          )}

          {activeTab === "discover" && (
            <div className="discover-page">
              <div className="page-heading">
                <div>
                  <p className="eyebrow">MEET SOMEONE NEW</p>
                  <h1>Discover</h1>
                  <p className="subtitle">
                    Good connections start with a swipe.
                  </p>
                </div>
                <span className="profile-counter">
                  {profiles.length} profiles left
                </span>
              </div>

              {loading ? (
                <div className="placeholder">
                  <p>Loading profiles...</p>
                </div>
              ) : activeProfile ? (
                <div className="card-area">
                  <article
  className={`profile-card ${isDragging ? "dragging" : ""}`}
  onPointerDown={handlePointerDown}
  onPointerMove={handlePointerMove}
  onPointerUp={handlePointerUp}
  onPointerCancel={handlePointerUp}
  style={{
    transform: `translateX(${dragX}px) rotate(${dragX * 0.04}deg)`,
    transition: isDragging ? "none" : "transform 0.3s ease"
  }}
>


  {swipeDirection === "right" && (
  <div className="swipe-indicator like-indicator">
    LIKE ❤️
  </div>
)}

{swipeDirection === "left" && (
  <div className="swipe-indicator pass-indicator">
    PASS ✕
  </div>
)}
                    <div className="profile-image">
                      <img
                        src={activeProfile.photo}
                        alt={activeProfile.name}
                      />
                      <div className="image-gradient"></div>

                      <div className="profile-info">
                        <h2>
                          {activeProfile.name}, {activeProfile.age}
                        </h2>
                        <p>
                          <MapPin size={15} />
                          {activeProfile.city}
                        </p>
                      </div>
                    </div>

                    <div className="profile-details">
                      <p className="bio">{activeProfile.bio}</p>

                      <div className="interests">
                        {activeProfile.interests.map((interest) => (
                          <span key={interest}>{interest}</span>
                        ))}
                      </div>
                    </div>
                  </article>

                  <div className="swipe-actions">
                    <button
                      className="pass-button"
                      onClick={() => handleButtonSwipe("pass")}
                      disabled={swiping}
                      aria-label="Pass profile"
                    >
                      <X size={27} />
                    </button>

                    <button
                      className="like-button"
                      onClick={() => handleButtonSwipe("like")}
                      disabled={swiping}
                      aria-label="Like profile"
                    >
                      <Heart size={27} fill="currentColor" />
                    </button>
                  </div>

                  <p className="swipe-hint">
                    <X size={14} /> Pass
                    <span>•</span>
                    <Heart size={14} /> Like
                  </p>
                </div>
              ) : (
                <div className="placeholder empty-state">
                  <div className="empty-state-icon">
                    <Heart size={44} />
                  </div>
                  <h2>You've seen everyone!</h2>
                  <p> You've explored all available profiles.
                      New connections may be waiting for you soon.</p>
                  <button onClick={loadFeed}>
                    <RotateCcw size={16} />
                    Check for new profiles
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "matches" && (
            <div className="matches-page">
              <p className="eyebrow">YOUR CONNECTIONS</p>
              <h1>Matches</h1>
              <p className="subtitle">
                People who liked you back.
              </p>

              {matches.length === 0 ? (
                <div className="placeholder">
                  <MessageCircle size={42} />
                  <h2>No matches yet</h2>
                  <p>Keep discovering to find your connection.</p>
                  <button onClick={() => setActiveTab("discover")}>
                    Discover people
                  </button>
                </div>
              ) : (
                <div className="matches-grid">
                  {matches.map((match) => (
                    <article className="match-card" key={match.id}>
                      <img src={match.photo} alt={match.name} />
                      <div>
                        <h3>{match.name}, {match.age}</h3>
                        <p>
                          <MapPin size={14} />
                          {match.city}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <nav className="mobile-nav">
        <button
          className={activeTab === "home" ? "mobile-active" : ""}
          onClick={() => setActiveTab("home")}
        >
          <Home size={21} />
          Home
        </button>
        <button
          className={activeTab === "discover" ? "mobile-active" : ""}
          onClick={() => setActiveTab("discover")}
        >
          <Compass size={21} />
          Discover
        </button>
        <button
          className={activeTab === "matches" ? "mobile-active" : ""}
          onClick={() => setActiveTab("matches")}
        >
          <Users size={21} />
          Matches
        </button>
      </nav>

      {currentMatch && (
        <div className="match-overlay">
          <div className="match-modal">
            <button
              className="close-match"
              onClick={() => setCurrentMatch(null)}
            >
              <X size={22} />
            </button>

            <div className="match-heart">
              <Heart size={38} fill="currentColor" />
            </div>

            <p className="eyebrow">IT'S MUTUAL!</p>
            <h2>It's a match!</h2>
            <p>You and {currentMatch.name} liked each other.</p>

            <img
              className="match-photo"
              src={currentMatch.photo}
              alt={currentMatch.name}
            />

            <button
              className="match-done"
              onClick={() => {
                setCurrentMatch(null);
                setActiveTab("matches");
              }}
            >
              View matches
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;