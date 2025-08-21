import React from 'react';
import TaskCard from '../common/TaskCard';
import FormField from '../common/FormField';

export default function WebDevSection() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-teal-400 mb-2">Full Stack Web Development</h2>
        <p className="text-gray-400">Modern web development tools and integrations</p>
      </div>

      <TaskCard
        title="Speech to Text Conversion"
        description="Convert microphone input to text using Web Speech API"
      >
        <div className="space-y-4">
          <FormField
            label="Language"
            type="select"
            options={[
              { value: 'en-US', label: 'English (US)' },
              { value: 'en-GB', label: 'English (UK)' },
              { value: 'es-ES', label: 'Spanish' },
              { value: 'fr-FR', label: 'French' },
              { value: 'de-DE', label: 'German' },
              { value: 'ja-JP', label: 'Japanese' },
              { value: 'zh-CN', label: 'Chinese (Simplified)' }
            ]}
          />
          <FormField
            label="Continuous Recognition"
            type="select"
            options={[
              { value: 'true', label: 'Yes (Continuous)' },
              { value: 'false', label: 'No (Single phrase)' }
            ]}
          />
          <FormField
            label="Interim Results"
            type="select"
            options={[
              { value: 'true', label: 'Show interim results' },
              { value: 'false', label: 'Final results only' }
            ]}
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Camera Photo Capture"
        description="Access webcam and capture photos with custom settings"
      >
        <div className="space-y-4">
          <FormField
            label="Video Resolution"
            type="select"
            options={[
              { value: '640x480', label: '640x480 (VGA)' },
              { value: '1280x720', label: '1280x720 (HD)' },
              { value: '1920x1080', label: '1920x1080 (Full HD)' },
              { value: '3840x2160', label: '3840x2160 (4K)' }
            ]}
          />
          <FormField
            label="Image Format"
            type="select"
            options={[
              { value: 'image/png', label: 'PNG' },
              { value: 'image/jpeg', label: 'JPEG' },
              { value: 'image/webp', label: 'WebP' }
            ]}
          />
          <FormField
            label="Image Quality (0.1-1.0)"
            type="number"
            placeholder="0.9"
          />
          <FormField
            label="Auto-save Location"
            placeholder="/downloads/captured-photos/"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Live Camera Stream"
        description="Set up live video streaming with WebRTC"
      >
        <div className="space-y-4">
          <FormField
            label="Stream Resolution"
            type="select"
            options={[
              { value: '640x480', label: '640x480' },
              { value: '1280x720', label: '1280x720' },
              { value: '1920x1080', label: '1920x1080' }
            ]}
          />
          <FormField
            label="Frame Rate"
            type="number"
            placeholder="30"
          />
          <FormField
            label="Stream Destination"
            type="select"
            options={[
              { value: 'local', label: 'Local Display' },
              { value: 'rtmp', label: 'RTMP Server' },
              { value: 'webrtc', label: 'WebRTC Peer' }
            ]}
          />
          <FormField
            label="RTMP URL (if applicable)"
            placeholder="rtmp://localhost:1935/live/stream"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Video Recording & Instagram Post"
        description="Record video and automatically post to Instagram"
      >
        <div className="space-y-4">
          <FormField
            label="Recording Duration (seconds)"
            type="number"
            placeholder="30"
          />
          <FormField
            label="Video Quality"
            type="select"
            options={[
              { value: 'low', label: 'Low (480p)' },
              { value: 'medium', label: 'Medium (720p)' },
              { value: 'high', label: 'High (1080p)' }
            ]}
          />
          <FormField
            label="Instagram Username"
            placeholder="your_instagram_handle"
            required
          />
          <FormField
            label="Instagram Access Token"
            type="password"
            placeholder="Instagram API token"
            required
          />
          <FormField
            label="Caption"
            type="textarea"
            placeholder="Video caption with hashtags..."
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Google Search Engine"
        description="Create custom search engine with web scraping"
      >
        <div className="space-y-4">
          <FormField
            label="Search API"
            type="select"
            options={[
              { value: 'google-custom', label: 'Google Custom Search' },
              { value: 'bing', label: 'Bing Search API' },
              { value: 'scraping', label: 'Web Scraping' }
            ]}
          />
          <FormField
            label="API Key"
            type="password"
            placeholder="Your search API key"
          />
          <FormField
            label="Custom Search Engine ID"
            placeholder="Google CSE ID"
          />
          <FormField
            label="Results per Page"
            type="number"
            placeholder="10"
          />
          <FormField
            label="Safe Search"
            type="select"
            options={[
              { value: 'off', label: 'Off' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' }
            ]}
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Google Apps Script Integration"
        description="Execute custom Google Apps Script code"
      >
        <div className="space-y-4">
          <FormField
            label="Script Function Name"
            placeholder="myFunction"
            required
          />
          <FormField
            label="Script ID"
            placeholder="Google Apps Script project ID"
            required
          />
          <FormField
            label="Function Parameters"
            type="textarea"
            placeholder='{"param1": "value1", "param2": "value2"}'
          />
          <FormField
            label="OAuth Token"
            type="password"
            placeholder="Google OAuth token"
            required
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Drag & Drop Interface"
        description="Create interactive drag-and-drop elements"
      >
        <div className="space-y-4">
          <FormField
            label="Container Element ID"
            placeholder="drag-container"
          />
          <FormField
            label="Draggable Elements Class"
            placeholder="draggable-item"
          />
          <FormField
            label="Drop Zone Class"
            placeholder="drop-zone"
          />
          <FormField
            label="Animation Duration (ms)"
            type="number"
            placeholder="300"
          />
          <FormField
            label="Enable Touch Support"
            type="select"
            options={[
              { value: 'true', label: 'Yes' },
              { value: 'false', label: 'No' }
            ]}
          />
        </div>
      </TaskCard>

      <TaskCard
        title="ChatGPT Integration"
        description="Connect JavaScript application to ChatGPT API"
      >
        <div className="space-y-4">
          <FormField
            label="OpenAI API Key"
            type="password"
            placeholder="sk-..."
            required
          />
          <FormField
            label="Model"
            type="select"
            options={[
              { value: 'gpt-4', label: 'GPT-4' },
              { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
              { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' }
            ]}
          />
          <FormField
            label="Max Tokens"
            type="number"
            placeholder="150"
          />
          <FormField
            label="Temperature"
            type="number"
            placeholder="0.7"
          />
          <FormField
            label="System Message"
            type="textarea"
            placeholder="You are a helpful assistant..."
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Voice Input to ChatGPT"
        description="Use speech recognition with ChatGPT integration"
      >
        <div className="space-y-4">
          <FormField
            label="Speech Recognition Language"
            type="select"
            options={[
              { value: 'en-US', label: 'English (US)' },
              { value: 'en-GB', label: 'English (UK)' },
              { value: 'es-ES', label: 'Spanish' },
              { value: 'fr-FR', label: 'French' }
            ]}
          />
          <FormField
            label="OpenAI API Key"
            type="password"
            placeholder="sk-..."
            required
          />
          <FormField
            label="Voice Response"
            type="select"
            options={[
              { value: 'text-only', label: 'Text Only' },
              { value: 'text-to-speech', label: 'Text-to-Speech' },
              { value: 'both', label: 'Both Text and Speech' }
            ]}
          />
          <FormField
            label="Auto-listen"
            type="select"
            options={[
              { value: 'true', label: 'Yes' },
              { value: 'false', label: 'No' }
            ]}
          />
        </div>
      </TaskCard>

      <TaskCard
        title="AI Image Generation"
        description="Generate images from ChatGPT prompts using DALL-E"
      >
        <div className="space-y-4">
          <FormField
            label="OpenAI API Key"
            type="password"
            placeholder="sk-..."
            required
          />
          <FormField
            label="Image Model"
            type="select"
            options={[
              { value: 'dall-e-3', label: 'DALL-E 3' },
              { value: 'dall-e-2', label: 'DALL-E 2' }
            ]}
          />
          <FormField
            label="Image Size"
            type="select"
            options={[
              { value: '1024x1024', label: '1024x1024' },
              { value: '1792x1024', label: '1792x1024' },
              { value: '1024x1792', label: '1024x1792' }
            ]}
          />
          <FormField
            label="Image Quality"
            type="select"
            options={[
              { value: 'standard', label: 'Standard' },
              { value: 'hd', label: 'HD' }
            ]}
          />
          <FormField
            label="Number of Images"
            type="number"
            placeholder="1"
          />
        </div>
      </TaskCard>
    </div>
  );
}