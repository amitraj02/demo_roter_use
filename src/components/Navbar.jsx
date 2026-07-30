import React from 'react';

function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">MyLearningApp</div>
        <ul className="nav-menu">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              Home
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'projectInfo' ? 'active' : ''}`}
              onClick={() => setActiveTab('projectInfo')}
            >
              Project Info
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'projectFlowDiagram' ? 'active' : ''}`}
              onClick={() => setActiveTab('projectFlowDiagram')}
            >
              Project Flow Diagram
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'filesAndPurpose' ? 'active' : ''}`}
              onClick={() => setActiveTab('filesAndPurpose')}
            >
              files&purpos
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              Profile
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
