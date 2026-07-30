import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import ProjectInfo from './components/ProjectInfo'
import ProjectFlowDiagram from './components/ProjectFlowDiagram'
import FilesAndPurpose from './components/FilesAndPurpose'
import Profile from './components/Profile'

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'projectInfo':
        return <ProjectInfo />;
      case 'projectFlowDiagram':
        return <ProjectFlowDiagram />;
      case 'filesAndPurpose':
        return <FilesAndPurpose />;
      case 'profile':
        return <Profile />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main>
        {renderContent()}
      </main>
    </>
  );
}

export default App
