import React from 'react';

function ProjectInfo() {
  return (
    <div className="page-content">
      <div className="section-header">
        <h2>About This Project</h2>
        <p>Below is a table showing the tools and versions I am using to build this app.</p>
      </div>

      <div className="specs-table-container">
        <table className="specs-table">
          <thead>
            <tr>
              <th>Tool Name</th>
              <th>Version / Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="spec-key">React</td>
              <td className="spec-val">19.2.7</td>
            </tr>
            <tr>
              <td className="spec-key">Vite</td>
              <td className="spec-val">8.1.1</td>
            </tr>
            <tr>
              <td className="spec-key">CSS File</td>
              <td className="spec-val">index.css (Custom)</td>
            </tr>
            <tr>
              <td className="spec-key">GitHub Repo</td>
              <td className="spec-val">demo_roter_use</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProjectInfo;
