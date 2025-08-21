import React from 'react';
import TaskCard from '../common/TaskCard';
import FormField from '../common/FormField';

export default function GitSection() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-orange-400 mb-2">Git Operations</h2>
        <p className="text-gray-400">Version control and repository management</p>
      </div>

      <TaskCard
        title="Create Repository & Push to GitHub"
        description="Initialize repository, commit files, and push to GitHub"
      >
        <div className="space-y-4">
          <FormField
            label="Repository Name"
            placeholder="my-awesome-project"
            required
          />
          <FormField
            label="GitHub Username"
            placeholder="your-username"
            required
          />
          <FormField
            label="GitHub Token"
            type="password"
            placeholder="ghp_xxxxxxxxxxxx"
            required
          />
          <FormField
            label="Repository Description"
            type="textarea"
            placeholder="A brief description of your project"
          />
          <FormField
            label="Initial Files"
            type="file"
            multiple
            accept="*"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Branch Management & Merge"
        description="Create feature branch, make changes, and merge to main"
      >
        <div className="space-y-4">
          <FormField
            label="Repository URL"
            type="url"
            placeholder="https://github.com/username/repo.git"
            required
          />
          <FormField
            label="Branch Name"
            placeholder="feature/new-feature"
            required
          />
          <FormField
            label="Commit Message"
            placeholder="Add new feature implementation"
            required
          />
          <FormField
            label="Files to Commit"
            type="file"
            multiple
            accept="*"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Fork & Pull Request"
        description="Fork repository, make modifications, and create pull request"
      >
        <div className="space-y-4">
          <FormField
            label="Original Repository URL"
            type="url"
            placeholder="https://github.com/original-owner/repo"
            required
          />
          <FormField
            label="Your GitHub Username"
            placeholder="your-username"
            required
          />
          <FormField
            label="GitHub Token"
            type="password"
            placeholder="ghp_xxxxxxxxxxxx"
            required
          />
          <FormField
            label="Pull Request Title"
            placeholder="Fix bug in authentication module"
            required
          />
          <FormField
            label="Pull Request Description"
            type="textarea"
            placeholder="Detailed description of changes made..."
            required
          />
          <FormField
            label="Modified Files"
            type="file"
            multiple
            accept="*"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Git Configuration"
        description="Set up Git user configuration and SSH keys"
      >
        <div className="space-y-4">
          <FormField
            label="Git Username"
            placeholder="Your Name"
            required
          />
          <FormField
            label="Git Email"
            type="email"
            placeholder="your.email@example.com"
            required
          />
          <FormField
            label="SSH Key Type"
            type="select"
            options={[
              { value: 'rsa', label: 'RSA (Recommended)' },
              { value: 'ed25519', label: 'ED25519 (Modern)' },
              { value: 'ecdsa', label: 'ECDSA' }
            ]}
          />
          <FormField
            label="SSH Key Comment"
            placeholder="your.email@example.com"
          />
        </div>
      </TaskCard>
    </div>
  );
}