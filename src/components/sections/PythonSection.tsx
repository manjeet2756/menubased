import React, { useState } from 'react';
import TaskCard from '../common/TaskCard';
import FormField from '../common/FormField';

export default function PythonSection() {
  const [taskStates, setTaskStates] = useState<Record<string, any>>({});
  const [results, setResults] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const updateTaskState = (taskId: string, updates: any) => {
    setTaskStates(prev => ({
      ...prev,
      [taskId]: { ...prev[taskId], ...updates }
    }));
  };

  const executeTask = async (taskId: string, mockResult: any) => {
    setLoading(prev => ({ ...prev, [taskId]: true }));
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setResults(prev => ({
      ...prev,
      [taskId]: mockResult
    }));
    
    setLoading(prev => ({ ...prev, [taskId]: false }));
  };

  const tasks = [
    {
      id: 'ram-usage',
      title: 'Read RAM Usage',
      description: 'Monitor system memory usage and display statistics'
    },
    {
      id: 'whatsapp-message',
      title: 'Send WhatsApp Message',
      description: 'Send messages via WhatsApp Web API'
    },
    {
      id: 'send-email',
      title: 'Send Email',
      description: 'Send emails using SMTP configuration'
    },
    {
      id: 'whatsapp-unsaved',
      title: 'WhatsApp to Unsaved Number',
      description: 'Send WhatsApp message without saving contact'
    },
    {
      id: 'send-sms',
      title: 'Send SMS',
      description: 'Send SMS messages via API service'
    },
    {
      id: 'phone-call',
      title: 'Make Phone Call',
      description: 'Initiate phone calls using VoIP services'
    },
    {
      id: 'google-search',
      title: 'Google Search',
      description: 'Perform Google search and display results'
    },
    {
      id: 'social-media-post',
      title: 'Post to Social Media',
      description: 'Post content to Instagram, X (Twitter), or Facebook'
    },
    {
      id: 'download-website',
      title: 'Download Website Data',
      description: 'Scrape and download entire website content'
    },
    {
      id: 'anonymous-email',
      title: 'Email Anonymously',
      description: 'Send anonymous emails through secure channels'
    },
    {
      id: 'tuple-vs-list',
      title: 'Tuple vs List Comparison',
      description: 'Educational comparison of Python data structures'
    },
    {
      id: 'create-image',
      title: 'Create Digital Image',
      description: 'Generate digital images using Python libraries'
    },
    {
      id: 'face-swap',
      title: 'Swap Faces Between Images',
      description: 'AI-powered face swapping between two images'
    }
  ];

  const renderTaskContent = (task: any) => {
    const taskId = task.id;
    const state = taskStates[taskId] || {};

    switch (taskId) {
      case 'ram-usage':
        return (
          <div className="space-y-4">
            <FormField
              label="Refresh Interval (seconds)"
              type="number"
              value={state.interval || 5}
              onChange={(value) => updateTaskState(taskId, { interval: parseInt(value) })}
              placeholder="5"
            />
          </div>
        );

      case 'whatsapp-message':
      case 'whatsapp-unsaved':
        return (
          <div className="space-y-4">
            <FormField
              label="Phone Number"
              value={state.phone || ''}
              onChange={(value) => updateTaskState(taskId, { phone: value })}
              placeholder="+1234567890"
              required
            />
            <FormField
              label="Message"
              type="textarea"
              value={state.message || ''}
              onChange={(value) => updateTaskState(taskId, { message: value })}
              placeholder="Enter your message here..."
              required
            />
          </div>
        );

      case 'send-email':
      case 'anonymous-email':
        return (
          <div className="space-y-4">
            <FormField
              label="SMTP Server"
              value={state.smtp || ''}
              onChange={(value) => updateTaskState(taskId, { smtp: value })}
              placeholder="smtp.gmail.com"
              required
            />
            <FormField
              label="Port"
              type="number"
              value={state.port || 587}
              onChange={(value) => updateTaskState(taskId, { port: parseInt(value) })}
              placeholder="587"
            />
            <FormField
              label="From Email"
              type="email"
              value={state.fromEmail || ''}
              onChange={(value) => updateTaskState(taskId, { fromEmail: value })}
              placeholder="sender@example.com"
              required
            />
            <FormField
              label="App Password"
              type="password"
              value={state.password || ''}
              onChange={(value) => updateTaskState(taskId, { password: value })}
              placeholder="Your app password"
              required
            />
            <FormField
              label="To Email"
              type="email"
              value={state.toEmail || ''}
              onChange={(value) => updateTaskState(taskId, { toEmail: value })}
              placeholder="recipient@example.com"
              required
            />
            <FormField
              label="Subject"
              value={state.subject || ''}
              onChange={(value) => updateTaskState(taskId, { subject: value })}
              placeholder="Email subject"
              required
            />
            <FormField
              label="Message"
              type="textarea"
              value={state.message || ''}
              onChange={(value) => updateTaskState(taskId, { message: value })}
              placeholder="Email body content..."
              required
            />
          </div>
        );

      case 'send-sms':
        return (
          <div className="space-y-4">
            <FormField
              label="SMS Service Provider"
              type="select"
              value={state.provider || ''}
              onChange={(value) => updateTaskState(taskId, { provider: value })}
              options={[
                { value: 'twilio', label: 'Twilio' },
                { value: 'nexmo', label: 'Vonage (Nexmo)' },
                { value: 'textmagic', label: 'TextMagic' }
              ]}
              required
            />
            <FormField
              label="API Key"
              type="password"
              value={state.apiKey || ''}
              onChange={(value) => updateTaskState(taskId, { apiKey: value })}
              placeholder="Your API key"
              required
            />
            <FormField
              label="Phone Number"
              value={state.phone || ''}
              onChange={(value) => updateTaskState(taskId, { phone: value })}
              placeholder="+1234567890"
              required
            />
            <FormField
              label="Message"
              type="textarea"
              value={state.message || ''}
              onChange={(value) => updateTaskState(taskId, { message: value })}
              placeholder="SMS message content..."
              required
            />
          </div>
        );

      case 'google-search':
        return (
          <div className="space-y-4">
            <FormField
              label="Search Query"
              value={state.query || ''}
              onChange={(value) => updateTaskState(taskId, { query: value })}
              placeholder="Enter search terms..."
              required
            />
            <FormField
              label="Number of Results"
              type="number"
              value={state.numResults || 10}
              onChange={(value) => updateTaskState(taskId, { numResults: parseInt(value) })}
              placeholder="10"
            />
          </div>
        );

      case 'face-swap':
        return (
          <div className="space-y-4">
            <FormField
              label="Source Image"
              type="file"
              accept="image/*"
              onChange={(value) => updateTaskState(taskId, { sourceImage: value })}
              required
            />
            <FormField
              label="Target Image"
              type="file"
              accept="image/*"
              onChange={(value) => updateTaskState(taskId, { targetImage: value })}
              required
            />
          </div>
        );

      default:
        return (
          <div className="text-gray-400 text-sm">
            Dynamic inputs will be generated based on the selected task requirements.
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-blue-400 mb-2">Python Tasks</h2>
        <p className="text-gray-400">Execute Python automation and utility scripts with dynamic inputs</p>
      </div>

      <div className="grid gap-6">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
            onExecute={() => executeTask(task.id, {
              type: 'success',
              message: `${task.title} executed successfully`,
              data: `Mock output for ${task.title}\nExecution completed at ${new Date().toLocaleTimeString()}`
            })}
            isLoading={loading[task.id]}
            result={results[task.id]}
          >
            {renderTaskContent(task)}
          </TaskCard>
        ))}
      </div>
    </div>
  );
}