import React from 'react';

function ProjectInfo() {
  const specs = [
    { key: 'Framework', value: 'React 19.2.7' },
    { key: 'Build Tool', value: 'Vite 8.1.1' },
    { key: 'Linter', value: 'Oxlint 1.71.0' },
    { key: 'Styling', value: 'Vanilla CSS (Glassmorphism)' },
    { key: 'Repository', value: 'demo_roter_use' },
    { key: 'Developer', value: 'Amitraj' }
  ];

  return (
    <div className="page-content fade-in">
      <div className="section-header">
        <h2>Project Specification</h2>
        <p>Technical details and configuration of this React application.</p>
      </div>

      <div className="specs-table-container">
        <table className="specs-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {specs.map((spec, index) => (
              <tr key={index}>
                <td className="spec-key">{spec.key}</td>
                <td className="spec-val">{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProjectInfo;
