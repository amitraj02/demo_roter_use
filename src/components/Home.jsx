import React from 'react';

function Home() {
  return (
    <div className="page-content">
      <div className="hero-section">
        <h1>My First React Website</h1>
        <p className="subtitle">This is a simple React application I built to learn hooks, state, and component rendering.</p>
      </div>
      
      <h2>What I Learned So Far:</h2>
      <div className="features-grid">
        <div className="feature-card">
          <h3>1. Components</h3>
          <p>Dividing the page layout into smaller reusable parts like Navbar, Home, and Profile.</p>
        </div>
        <div className="feature-card">
          <h3>2. State (useState Hook)</h3>
          <p>Using React state to keep track of the currently selected tab and changing views dynamically.</p>
        </div>
        <div className="feature-card">
          <h3>3. CSS Styling</h3>
          <p>Writing simple CSS styles in index.css to format tables, cards, and navigation links.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
