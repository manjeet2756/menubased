import React from 'react';
import TaskCard from '../common/TaskCard';
import FormField from '../common/FormField';

export default function AWSSection() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-red-400 mb-2">AWS Tasks</h2>
        <p className="text-gray-400">Simple AWS services documentation and case studies</p>
      </div>

      <TaskCard
        title="AWS User Case Studies Blog"
        description="Create blog content about AWS user case studies and success stories"
      >
        <div className="space-y-4">
          <FormField
            label="Case Study Topic"
            type="select"
            options={[
              { value: 'startup-migration', label: 'Startup Migration to AWS' },
              { value: 'enterprise-scaling', label: 'Enterprise Scaling with AWS' },
              { value: 'cost-optimization', label: 'Cost Optimization Case Study' },
              { value: 'disaster-recovery', label: 'Disaster Recovery Implementation' },
              { value: 'machine-learning', label: 'ML/AI Implementation on AWS' },
              { value: 'serverless-architecture', label: 'Serverless Architecture Migration' }
            ]}
            required
          />
          <FormField
            label="Company/Industry Focus"
            placeholder="e.g., Healthcare, Finance, E-commerce"
          />
          <FormField
            label="AWS Services Used"
            type="textarea"
            placeholder="EC2, S3, RDS, Lambda, etc."
          />
          <FormField
            label="Business Challenge"
            type="textarea"
            placeholder="What problem was the company trying to solve?"
            required
          />
          <FormField
            label="Solution Overview"
            type="textarea"
            placeholder="How did AWS services solve the problem?"
            required
          />
          <FormField
            label="Key Benefits Achieved"
            type="textarea"
            placeholder="Cost savings, performance improvements, scalability, etc."
          />
          <FormField
            label="Implementation Timeline"
            placeholder="e.g., 6 months, 1 year"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="S3 Storage Classes Blog"
        description="Create comprehensive content about AWS S3 storage classes"
      >
        <div className="space-y-4">
          <FormField
            label="Blog Focus"
            type="select"
            options={[
              { value: 'comparison', label: 'Storage Classes Comparison' },
              { value: 'cost-analysis', label: 'Cost Analysis Guide' },
              { value: 'best-practices', label: 'Best Practices Guide' },
              { value: 'migration-strategies', label: 'Data Migration Strategies' },
              { value: 'use-cases', label: 'Real-world Use Cases' }
            ]}
            required
          />
          <FormField
            label="Target Audience"
            type="select"
            options={[
              { value: 'beginners', label: 'AWS Beginners' },
              { value: 'intermediate', label: 'Intermediate Users' },
              { value: 'enterprise', label: 'Enterprise Architects' },
              { value: 'developers', label: 'Developers' }
            ]}
          />
          <FormField
            label="Storage Classes to Cover"
            type="textarea"
            placeholder="Standard, Standard-IA, One Zone-IA, Glacier, Glacier Deep Archive, etc."
          />
          <FormField
            label="Include Cost Examples"
            type="select"
            options={[
              { value: 'yes', label: 'Yes, include pricing examples' },
              { value: 'no', label: 'No, focus on features only' }
            ]}
          />
          <FormField
            label="Data Scenarios"
            type="textarea"
            placeholder="Backup data, archived logs, media files, etc."
          />
        </div>
      </TaskCard>

      <TaskCard
        title="AWS Q Service Blog"
        description="Create content about AWS Q generative AI service"
      >
        <div className="space-y-4">
          <FormField
            label="Content Type"
            type="select"
            options={[
              { value: 'introduction', label: 'Introduction to AWS Q' },
              { value: 'features-overview', label: 'Features Overview' },
              { value: 'implementation-guide', label: 'Implementation Guide' },
              { value: 'comparison', label: 'Comparison with Other AI Services' },
              { value: 'use-cases', label: 'Business Use Cases' },
              { value: 'integration-patterns', label: 'Integration Patterns' }
            ]}
            required
          />
          <FormField
            label="Target Industry"
            type="select"
            options={[
              { value: 'general', label: 'General Business' },
              { value: 'finance', label: 'Financial Services' },
              { value: 'healthcare', label: 'Healthcare' },
              { value: 'retail', label: 'Retail & E-commerce' },
              { value: 'manufacturing', label: 'Manufacturing' },
              { value: 'education', label: 'Education' }
            ]}
          />
          <FormField
            label="Key Topics to Cover"
            type="textarea"
            placeholder="Business chat, code assistance, data analysis, etc."
          />
          <FormField
            label="Include Security Considerations"
            type="select"
            options={[
              { value: 'yes', label: 'Yes, include security details' },
              { value: 'no', label: 'Focus on functionality only' }
            ]}
          />
          <FormField
            label="Integration Services"
            type="textarea"
            placeholder="AWS services that integrate with Q (Connect, CodeWhisperer, etc.)"
          />
          <FormField
            label="Pricing Information"
            type="select"
            options={[
              { value: 'include', label: 'Include pricing details' },
              { value: 'exclude', label: 'Exclude pricing information' }
            ]}
          />
        </div>
      </TaskCard>

      <TaskCard
        title="AWS Architecture Blog"
        description="Create content about AWS architecture patterns and best practices"
      >
        <div className="space-y-4">
          <FormField
            label="Architecture Pattern"
            type="select"
            options={[
              { value: 'three-tier', label: '3-Tier Web Application' },
              { value: 'microservices', label: 'Microservices Architecture' },
              { value: 'serverless', label: 'Serverless Architecture' },
              { value: 'data-lake', label: 'Data Lake Architecture' },
              { value: 'hybrid-cloud', label: 'Hybrid Cloud Architecture' },
              { value: 'multi-region', label: 'Multi-Region Architecture' }
            ]}
            required
          />
          <FormField
            label="Application Type"
            placeholder="Web app, mobile backend, data processing, etc."
          />
          <FormField
            label="Core AWS Services"
            type="textarea"
            placeholder="List the main AWS services in the architecture"
            required
          />
          <FormField
            label="Scalability Requirements"
            type="textarea"
            placeholder="Expected traffic, data volume, user base, etc."
          />
          <FormField
            label="Security Considerations"
            type="textarea"
            placeholder="IAM, VPC, encryption, compliance requirements"
          />
          <FormField
            label="Cost Optimization Tips"
            type="textarea"
            placeholder="Reserved instances, spot instances, auto-scaling, etc."
          />
        </div>
      </TaskCard>
    </div>
  );
}