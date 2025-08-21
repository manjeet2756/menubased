import React from 'react';
import TaskCard from '../common/TaskCard';
import FormField from '../common/FormField';

export default function DockerSection() {
  const dockerTasks = [
    {
      id: 'menu-python',
      title: 'Menu-based Python Project in Docker',
      description: 'Run interactive Python applications with menu systems'
    },
    {
      id: 'docker-tool',
      title: 'Run Any Tool in Docker',
      description: 'Execute any software tool in containerized environment'
    },
    {
      id: 'apache-docker',
      title: 'Apache Webserver in Docker',
      description: 'Deploy Apache HTTP server with custom configuration'
    },
    {
      id: 'systemctl-docker',
      title: 'Run Systemctl in Docker',
      description: 'Execute systemd commands within Docker containers'
    },
    {
      id: 'gui-docker',
      title: 'GUI Software in Docker',
      description: 'Run graphical applications in Docker with X11 forwarding'
    },
    {
      id: 'audio-docker',
      title: 'Enable Audio in Docker',
      description: 'Configure audio support for Docker applications'
    },
    {
      id: 'docker-in-docker',
      title: 'Docker-in-Docker Setup',
      description: 'Run Docker containers within Docker (DinD)'
    }
  ];

  const jsTasks = [
    {
      id: 'webcam-capture',
      title: 'Capture Photo from Webcam',
      description: 'Access webcam and capture photos using JavaScript'
    },
    {
      id: 'email-js',
      title: 'Send Email via EmailJS',
      description: 'Send emails directly from browser using EmailJS API'
    },
    {
      id: 'photo-email',
      title: 'Send Captured Photo via Email',
      description: 'Capture photo and send it via email automatically'
    },
    {
      id: 'video-record',
      title: 'Record Video & Email',
      description: 'Record video and send via email'
    },
    {
      id: 'whatsapp-js',
      title: 'Send WhatsApp Message',
      description: 'Send WhatsApp messages using JavaScript'
    }
  ];

  const mlTasks = [
    {
      id: 'linear-regression',
      title: 'Linear Regression in Docker',
      description: 'Train linear regression model in containerized environment'
    },
    {
      id: 'flask-docker',
      title: 'Flask App in Docker',
      description: 'Deploy Flask web application with Docker'
    },
    {
      id: 'firefox-gui',
      title: 'Firefox in Docker with GUI',
      description: 'Run Firefox browser in Docker with graphical interface'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-blue-400 mb-2">Docker + JavaScript + Machine Learning</h2>
        <p className="text-gray-400">Containerized applications and web technologies</p>
      </div>

      {/* Docker Section */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-blue-300 mb-4">Docker Tasks</h3>
        <div className="grid gap-4">
          {dockerTasks.map((task) => (
            <TaskCard
              key={task.id}
              title={task.title}
              description={task.description}
            >
              <div className="space-y-4">
                <FormField
                  label="Docker Image"
                  placeholder="ubuntu:latest, python:3.9, etc."
                />
                <FormField
                  label="Container Name"
                  placeholder="my-container"
                />
                {task.id === 'gui-docker' && (
                  <FormField
                    label="Display Variable"
                    placeholder=":0.0"
                  />
                )}
                {task.id === 'apache-docker' && (
                  <FormField
                    label="Port Mapping"
                    placeholder="8080:80"
                  />
                )}
                <FormField
                  label="Additional Docker Options"
                  type="textarea"
                  placeholder="--volume, --env, etc."
                />
              </div>
            </TaskCard>
          ))}
        </div>
      </div>

      {/* JavaScript Section */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-teal-300 mb-4">JavaScript Tasks</h3>
        <div className="grid gap-4">
          {jsTasks.map((task) => (
            <TaskCard
              key={task.id}
              title={task.title}
              description={task.description}
            >
              <div className="space-y-4">
                {task.id === 'email-js' && (
                  <>
                    <FormField
                      label="EmailJS Service ID"
                      placeholder="service_xxxxxxx"
                    />
                    <FormField
                      label="EmailJS Template ID"
                      placeholder="template_xxxxxxx"
                    />
                    <FormField
                      label="EmailJS Public Key"
                      placeholder="Your public key"
                    />
                  </>
                )}
                {task.id === 'whatsapp-js' && (
                  <>
                    <FormField
                      label="Phone Number"
                      placeholder="+1234567890"
                    />
                    <FormField
                      label="Message"
                      type="textarea"
                      placeholder="Your message..."
                    />
                  </>
                )}
                {(task.id === 'webcam-capture' || task.id === 'video-record') && (
                  <FormField
                    label="Video Constraints"
                    type="textarea"
                    placeholder='{"width": 640, "height": 480}'
                  />
                )}
              </div>
            </TaskCard>
          ))}
        </div>
      </div>

      {/* ML Section */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-pink-300 mb-4">Machine Learning Tasks</h3>
        <div className="grid gap-4">
          {mlTasks.map((task) => (
            <TaskCard
              key={task.id}
              title={task.title}
              description={task.description}
            >
              <div className="space-y-4">
                {task.id === 'linear-regression' && (
                  <>
                    <FormField
                      label="Dataset File"
                      type="file"
                      accept=".csv,.json"
                    />
                    <FormField
                      label="Target Column"
                      placeholder="price, sales, etc."
                    />
                    <FormField
                      label="Feature Columns"
                      placeholder="feature1,feature2,feature3"
                    />
                  </>
                )}
                {task.id === 'flask-docker' && (
                  <>
                    <FormField
                      label="Flask App File"
                      type="file"
                      accept=".py"
                    />
                    <FormField
                      label="Requirements File"
                      type="file"
                      accept=".txt"
                    />
                    <FormField
                      label="Port"
                      type="number"
                      placeholder="5000"
                    />
                  </>
                )}
              </div>
            </TaskCard>
          ))}
        </div>
      </div>
    </div>
  );
}