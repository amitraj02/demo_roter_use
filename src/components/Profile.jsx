import React from 'react';

function Profile() {
  return (
    <div className="page-content fade-in">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">AR</div>
          <div className="profile-titles">
            <h2>Amitraj</h2>
            <p>React Developer</p>
          </div>
        </div>
        <div className="profile-body">
          <div className="bio">
            <p>Passionate developer creating interactive web experiences. Focused on UI/UX design, clean components, and efficient logic.</p>
          </div>
          <div className="profile-stats">
            <div className="stat">
              <span className="stat-num">12+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat">
              <span className="stat-num">500+</span>
              <span className="stat-label">Commits</span>
            </div>
            <div className="stat">
              <span className="stat-num">100%</span>
              <span className="stat-label">Responsive</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
