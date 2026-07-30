import React from 'react';

function Profile() {
  return (
    <div className="page-content">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">A</div>
          <div className="profile-titles">
            <h2>Amit's Profile</h2>
            <p>Student / Beginner Developer</p>
          </div>
        </div>
        
        <div className="bio">
          <p><strong>About Me:</strong> I am learning web development. I started with HTML, CSS, and JavaScript, and now I am learning React and Vite.</p>
          <p style={{ marginTop: '10px' }}><strong>My Goals:</strong> Build real-world projects, learn routing, and practice state management.</p>
        </div>

        <div className="profile-stats">
          <div className="stat">
            <span className="stat-num">3</span>
            <span className="stat-label">Tabs Created</span>
          </div>
          <div className="stat">
            <span className="stat-num">1</span>
            <span className="stat-label">Week Learning</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
