import React from 'react';

function Home() {
  return (
    <div className="page-content fade-in">
      <div className="hero-section">
        <h1>Welcome to Amitraj's React App</h1>
        <p className="subtitle">Building responsive, beautiful user interfaces with Vite, React, and custom styling.</p>
      </div>
      
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Vite Speed</h3>
          <p>Super fast Hot Module Replacement (HMR) for instant development feedback.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🎨</div>
          <h3>Custom Styles</h3>
          <p>Hand-crafted CSS with modern glassmorphism, responsive grids, and typography.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📁</div>
          <h3>Git Pushed</h3>
          <p>Direct integration with GitHub for version control and collaborative coding.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
