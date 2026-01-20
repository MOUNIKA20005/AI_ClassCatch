// frontend/src/pages/About.jsx
import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      <div className="about-overlay">
        <h1 className="about-title">About ClassCatch</h1>
        <p className="about-text">
          ClassCatch is designed to help students catch up on missed lectures,
          access notes, summaries, and stay connected with their classes.  
          Our mission is to bridge the gap between students and learning with
          technology that’s intuitive, powerful, and reliable.
        </p>

        <div className="about-cards">
          <div className="card">
            <h3>🎥 Recorded Lectures</h3>
            <p>Never miss out—watch lectures anytime, anywhere.</p>
          </div>
          <div className="card">
            <h3>📘 Notes & Summaries</h3>
            <p>Quick, reliable, and well-structured study materials.</p>
          </div>
          <div className="card">
            <h3>💬 Discussion Forums</h3>
            <p>Collaborate with peers and clarify doubts instantly.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
