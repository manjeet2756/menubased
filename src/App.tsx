import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import PythonSection from './components/sections/PythonSection';
import LinuxSection from './components/sections/LinuxSection';
import DockerSection from './components/sections/DockerSection';
import GitSection from './components/sections/GitSection';
import KubernetesSection from './components/sections/KubernetesSection';
import MLSection from './components/sections/MLSection';
import WebDevSection from './components/sections/WebDevSection';
import AWSSection from './components/sections/AWSSection';

export type ActiveSection = 'python' | 'linux' | 'docker' | 'git' | 'kubernetes' | 'ml' | 'webdev' | 'aws';

function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('python');
  const [projectLinks, setProjectLinks] = useState({
    github: '',
    linkedin: ''
  });

  const renderSection = () => {
    switch (activeSection) {
      case 'python':
        return <PythonSection />;
      case 'linux':
        return <LinuxSection />;
      case 'docker':
        return <DockerSection />;
      case 'git':
        return <GitSection />;
      case 'kubernetes':
        return <KubernetesSection />;
      case 'ml':
        return <MLSection />;
      case 'webdev':
        return <WebDevSection />;
      case 'aws':
        return <AWSSection />;
      default:
        return <PythonSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="flex">
        <Sidebar 
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          projectLinks={projectLinks}
          setProjectLinks={setProjectLinks}
        />
        <main className="flex-1 ml-64 p-6">
          <div className="max-w-6xl mx-auto">
            <header className="mb-8">
              <h1 className="text-4xl font-bold text-blue-400 mb-2">CommandHub</h1>
              <p className="text-gray-300 text-lg">All-in-One Command & Tool Platform</p>
            </header>
            {renderSection()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;