import React from 'react';

function FilesAndPurpose() {
  const filesList = [
    { name: 'index.html', cat: 'Entry Point', desc: 'The main HTML webpage skeleton. Loads src/main.jsx.' },
    { name: 'src/main.jsx', cat: 'React Source', desc: 'Bootstraps React and mounts the App component into the #root element.' },
    { name: 'src/App.jsx', cat: 'React Source', desc: 'Main container component. Manages selected tab state and displays correct view.' },
    { name: 'src/index.css', cat: 'React Source', desc: 'Global stylesheet with custom styles for beginner-style light-theme layout.' },
    { name: 'src/components/Navbar.jsx', cat: 'React Component', desc: 'Navigation bar buttons to switch active page views.' },
    { name: 'src/components/Home.jsx', cat: 'React Component', desc: 'Home view showcasing introduction and learning topics.' },
    { name: 'src/components/ProjectInfo.jsx', cat: 'React Component', desc: 'Project specs view displaying table of versions/tools.' },
    { name: 'src/components/ProjectFlowDiagram.jsx', cat: 'React Component', desc: 'Flowchart diagram explaining execution steps.' },
    { name: 'src/components/FilesAndPurpose.jsx', cat: 'React Component', desc: 'This page containing the table of files and purposes.' },
    { name: 'src/components/Profile.jsx', cat: 'React Component', desc: 'Profile card showing bio and stats.' },
    { name: 'package.json', cat: 'Configuration', desc: 'Lists dependencies, React/Vite versions, and run scripts.' },
    { name: 'vite.config.js', cat: 'Configuration', desc: 'Vite build tool configuration integrating React plugin.' },
    { name: 'router.js', cat: 'Legacy (Old)', desc: 'Old client-side hash router used before switching to React.' }
  ];

  return (
    <div className="page-content">
      <div className="section-header">
        <h2>Files & Purpose</h2>
        <p>A list of all files in this project and their roles.</p>
      </div>

      <div className="specs-table-container" style={{ maxWidth: '100%' }}>
        <table className="specs-table">
          <thead>
            <tr>
              <th style={{ width: '25%' }}>File Path</th>
              <th style={{ width: '20%' }}>Category</th>
              <th>Purpose / What it does</th>
            </tr>
          </thead>
          <tbody>
            {filesList.map((file, idx) => (
              <tr key={idx}>
                <td className="spec-key" style={{ fontFamily: 'monospace', fontSize: '13px' }}>
                  {file.name}
                </td>
                <td style={{ fontWeight: '500' }}>{file.cat}</td>
                <td>{file.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        project files table end
      </div>
    </div>

  );
}

export default FilesAndPurpose;
