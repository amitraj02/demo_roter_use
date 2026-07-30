import React from 'react';

function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projectInfo', label: 'Project Info' },
    { id: 'profile', label: 'Profile' }
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-icon">⚛️</span>
          <span className="logo-text">AmitReact</span>
        </div>
        <ul className="nav-menu">
          {navItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button
                className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="btn-primary-sm" onClick={() => setActiveTab('profile')}>
            My Profile
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
