import React from 'react';
import { Code, Terminal, Container, GitBranch, Cloud, Brain, Globe, Rows as Aws, ExternalLink } from 'lucide-react';
import { ActiveSection } from '../App';

interface SidebarProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
  projectLinks: { github: string; linkedin: string };
  setProjectLinks: (links: { github: string; linkedin: string }) => void;
}

const sections = [
  { id: 'python' as ActiveSection, name: 'Python', icon: Code, color: 'text-yellow-400' },
  { id: 'linux' as ActiveSection, name: 'Linux (SSH)', icon: Terminal, color: 'text-green-400' },
  { id: 'docker' as ActiveSection, name: 'Docker + JS + ML', icon: Container, color: 'text-blue-400' },
  { id: 'git' as ActiveSection, name: 'Git', icon: GitBranch, color: 'text-orange-400' },
  { id: 'kubernetes' as ActiveSection, name: 'Kubernetes', icon: Cloud, color: 'text-purple-400' },
  { id: 'ml' as ActiveSection, name: 'Machine Learning', icon: Brain, color: 'text-pink-400' },
  { id: 'webdev' as ActiveSection, name: 'Full Stack Web', icon: Globe, color: 'text-teal-400' },
  { id: 'aws' as ActiveSection, name: 'AWS Tasks', icon: Aws, color: 'text-red-400' },
];

export default function Sidebar({ activeSection, setActiveSection, projectLinks, setProjectLinks }: SidebarProps) {
  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-gray-800 border-r border-gray-700 overflow-y-auto">
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-blue-400 mb-4">Navigation</h2>
          <nav className="space-y-2">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 hover:bg-gray-700 ${
                    activeSection === section.id
                      ? 'bg-gray-700 border-l-4 border-blue-400'
                      : 'hover:border-l-4 hover:border-gray-500'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 ${section.color}`} />
                  <span className="text-sm font-medium">{section.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-4">Project Links</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                GitHub Repository
              </label>
              <input
                type="url"
                value={projectLinks.github}
                onChange={(e) => setProjectLinks({ ...projectLinks, github: e.target.value })}
                placeholder="https://github.com/user/repo"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {projectLinks.github && (
                <a
                  href={projectLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-2 text-blue-400 hover:text-blue-300 text-sm"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Open GitHub
                </a>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                LinkedIn Post
              </label>
              <input
                type="url"
                value={projectLinks.linkedin}
                onChange={(e) => setProjectLinks({ ...projectLinks, linkedin: e.target.value })}
                placeholder="https://linkedin.com/posts/..."
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {projectLinks.linkedin && (
                <a
                  href={projectLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-2 text-blue-400 hover:text-blue-300 text-sm"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Open LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}