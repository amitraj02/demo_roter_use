import React from 'react';

function ProjectFlowDiagram() {
  return (
    <div className="page-content">
      <div className="section-header">
        <h2>Project Flow Diagram</h2>
        <p>This diagram shows how data and files flow in our simple React application.</p>
      </div>

      <div className="diagram-container">
        {/* Step 1 */}
        <div className="diagram-box">
          index.html
          <div style={{ fontWeight: 'normal', fontSize: '12px', marginTop: '4px' }}>Webpage Entry Point</div>
        </div>
        
        <div className="diagram-arrow">↓</div>
        
        {/* Step 2 */}
        <div className="diagram-box">
          src/main.jsx
          <div style={{ fontWeight: 'normal', fontSize: '12px', marginTop: '4px' }}>Mounts React into index.html</div>
        </div>
        
        <div className="diagram-arrow">↓</div>
        
        {/* Step 3 */}
        <div className="diagram-box" style={{ backgroundColor: '#fff9c4', borderColor: '#fbc02d' }}>
          src/App.jsx
          <div style={{ fontWeight: 'normal', fontSize: '12px', marginTop: '4px' }}>Holds activeTab state</div>
        </div>
        
        <div className="diagram-arrow">↓</div>

        {/* Splits into navbar and content */}
        <div className="diagram-split">
          <div className="diagram-branch">
            <div className="diagram-box style-component">
              src/components/Navbar.jsx
              <div style={{ fontWeight: 'normal', fontSize: '12px', marginTop: '4px' }}>Changes activeTab state when clicked</div>
            </div>
          </div>
          
          <div className="diagram-branch">
            <div className="diagram-box style-css">
              src/index.css
              <div style={{ fontWeight: 'normal', fontSize: '12px', marginTop: '4px' }}>Styles all pages & components</div>
            </div>
          </div>
        </div>

        <div className="diagram-arrow">↓</div>

        {/* Dynamic Pages */}
        <div className="diagram-box" style={{ width: '80%', backgroundColor: '#f3e5f5', borderColor: '#8e24aa' }}>
          Active Tab Component
          <div style={{ fontWeight: 'normal', fontSize: '12px', marginTop: '6px' }}>
            Renders: Home | Project Info | Profile | Project Flow Diagram
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectFlowDiagram;
