import React, { useState } from 'react';
import TaskCard from '../common/TaskCard';
import FormField from '../common/FormField';

export default function LinuxSection() {
  const [sshConnected, setSshConnected] = useState(false);
  const [sshConfig, setSshConfig] = useState({
    host: '',
    username: '',
    password: '',
    port: 22
  });

  const connectSSH = async () => {
    // Simulate SSH connection
    await new Promise(resolve => setTimeout(resolve, 2000));
    setSshConnected(true);
  };

  const linuxCommands = [
    'ls -la', 'pwd', 'whoami', 'uname -a', 'df -h', 'free -h', 'top', 'ps aux',
    'netstat -tuln', 'ifconfig', 'cat /etc/os-release', 'history', 'crontab -l',
    'systemctl status', 'journalctl -n 50', 'find /home -name "*.log"', 'grep -r "error" /var/log',
    'du -sh /*', 'lscpu', 'lsblk'
  ];

  if (!sshConnected) {
    return (
      <div className="space-y-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-green-400 mb-2">Linux (SSH)</h2>
          <p className="text-gray-400">Connect to remote Linux systems and execute commands</p>
        </div>

        <TaskCard
          title="SSH Connection Setup"
          description="Configure SSH credentials to connect to remote Linux system"
        >
          <div className="space-y-4">
            <FormField
              label="Host/IP Address"
              value={sshConfig.host}
              onChange={(value) => setSshConfig(prev => ({ ...prev, host: value }))}
              placeholder="192.168.1.100 or server.example.com"
              required
            />
            <FormField
              label="Username"
              value={sshConfig.username}
              onChange={(value) => setSshConfig(prev => ({ ...prev, username: value }))}
              placeholder="ubuntu, root, etc."
              required
            />
            <FormField
              label="Password"
              type="password"
              value={sshConfig.password}
              onChange={(value) => setSshConfig(prev => ({ ...prev, password: value }))}
              placeholder="SSH password"
              required
            />
            <FormField
              label="Port"
              type="number"
              value={sshConfig.port}
              onChange={(value) => setSshConfig(prev => ({ ...prev, port: parseInt(value) }))}
              placeholder="22"
            />
            <button
              onClick={connectSSH}
              className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors duration-200"
            >
              Connect SSH
            </button>
          </div>
        </TaskCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-green-400 mb-2">Linux (SSH)</h2>
        <p className="text-gray-400">Connected to {sshConfig.host} as {sshConfig.username}</p>
        <button
          onClick={() => setSshConnected(false)}
          className="mt-2 text-red-400 hover:text-red-300 text-sm"
        >
          Disconnect SSH
        </button>
      </div>

      <TaskCard
        title="Basic Linux Commands"
        description="Execute common Linux system commands"
      >
        <div className="space-y-4">
          <FormField
            label="Select Command"
            type="select"
            options={linuxCommands.map(cmd => ({ value: cmd, label: cmd }))}
            placeholder="Choose a command..."
          />
          <div className="text-sm text-gray-400">
            Or enter a custom command below:
          </div>
          <FormField
            label="Custom Command"
            placeholder="Enter any Linux command..."
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Terminal Enhancement Setup"
        description="Install and configure terminal improvements (zsh, oh-my-zsh, etc.)"
      >
        <div className="space-y-4">
          <FormField
            label="Enhancement Package"
            type="select"
            options={[
              { value: 'zsh', label: 'Install Zsh Shell' },
              { value: 'oh-my-zsh', label: 'Install Oh-My-Zsh' },
              { value: 'powerline', label: 'Install Powerline' },
              { value: 'vim-config', label: 'Enhanced Vim Configuration' }
            ]}
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Send Communications from Terminal"
        description="Send emails, WhatsApp, tweets, and SMS directly from Linux terminal"
      >
        <div className="space-y-4">
          <FormField
            label="Communication Type"
            type="select"
            options={[
              { value: 'email', label: 'Send Email' },
              { value: 'whatsapp', label: 'Send WhatsApp' },
              { value: 'twitter', label: 'Send Tweet' },
              { value: 'sms', label: 'Send SMS' }
            ]}
          />
          <FormField
            label="Recipient"
            placeholder="Email, phone number, or Twitter handle"
          />
          <FormField
            label="Message"
            type="textarea"
            placeholder="Message content..."
          />
        </div>
      </TaskCard>
    </div>
  );
}