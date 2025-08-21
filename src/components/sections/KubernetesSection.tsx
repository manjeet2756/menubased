import React, { useState } from 'react';
import TaskCard from '../common/TaskCard';
import FormField from '../common/FormField';

export default function KubernetesSection() {
  const [k8sConnected, setK8sConnected] = useState(false);
  const [k8sConfig, setK8sConfig] = useState({
    host: '',
    username: '',
    password: '',
    port: 22,
    kubeconfig: ''
  });

  const connectK8s = async () => {
    // Simulate K8s connection
    await new Promise(resolve => setTimeout(resolve, 2000));
    setK8sConnected(true);
  };

  const k8sCommands = [
    'kubectl get pods',
    'kubectl get services',
    'kubectl get deployments',
    'kubectl get nodes',
    'kubectl get namespaces',
    'kubectl describe pod',
    'kubectl logs',
    'kubectl apply -f',
    'kubectl delete',
    'kubectl scale'
  ];

  if (!k8sConnected) {
    return (
      <div className="space-y-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-purple-400 mb-2">Kubernetes (SSH)</h2>
          <p className="text-gray-400">Connect to Kubernetes cluster via SSH</p>
        </div>

        <TaskCard
          title="Kubernetes Connection Setup"
          description="Configure SSH connection to Kubernetes master node"
        >
          <div className="space-y-4">
            <FormField
              label="Kubernetes Master Host/IP"
              value={k8sConfig.host}
              onChange={(value) => setK8sConfig(prev => ({ ...prev, host: value }))}
              placeholder="k8s-master.example.com"
              required
            />
            <FormField
              label="SSH Username"
              value={k8sConfig.username}
              onChange={(value) => setK8sConfig(prev => ({ ...prev, username: value }))}
              placeholder="ubuntu, centos, etc."
              required
            />
            <FormField
              label="SSH Password"
              type="password"
              value={k8sConfig.password}
              onChange={(value) => setK8sConfig(prev => ({ ...prev, password: value }))}
              placeholder="SSH password"
              required
            />
            <FormField
              label="SSH Port"
              type="number"
              value={k8sConfig.port}
              onChange={(value) => setK8sConfig(prev => ({ ...prev, port: parseInt(value) }))}
              placeholder="22"
            />
            <FormField
              label="Kubeconfig Path (Optional)"
              value={k8sConfig.kubeconfig}
              onChange={(value) => setK8sConfig(prev => ({ ...prev, kubeconfig: value }))}
              placeholder="/home/user/.kube/config"
            />
            <button
              onClick={connectK8s}
              className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors duration-200"
            >
              Connect to Kubernetes
            </button>
          </div>
        </TaskCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-purple-400 mb-2">Kubernetes (SSH)</h2>
        <p className="text-gray-400">Connected to {k8sConfig.host}</p>
        <button
          onClick={() => setK8sConnected(false)}
          className="mt-2 text-red-400 hover:text-red-300 text-sm"
        >
          Disconnect
        </button>
      </div>

      <TaskCard
        title="Basic Kubernetes Commands"
        description="Execute essential kubectl commands on your cluster"
      >
        <div className="space-y-4">
          <FormField
            label="Select Command"
            type="select"
            options={k8sCommands.map(cmd => ({ value: cmd, label: cmd }))}
            placeholder="Choose a kubectl command..."
          />
          <FormField
            label="Namespace (Optional)"
            placeholder="default, kube-system, etc."
          />
          <FormField
            label="Resource Name (Optional)"
            placeholder="pod-name, service-name, etc."
          />
          <FormField
            label="Custom kubectl Command"
            placeholder="kubectl get pods -n production"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Deploy Application"
        description="Deploy applications using YAML manifests"
      >
        <div className="space-y-4">
          <FormField
            label="Deployment YAML"
            type="file"
            accept=".yaml,.yml"
          />
          <FormField
            label="Or paste YAML content"
            type="textarea"
            placeholder="apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-app..."
          />
          <FormField
            label="Namespace"
            placeholder="default"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Cluster Information"
        description="Get cluster status and resource information"
      >
        <div className="space-y-4">
          <FormField
            label="Information Type"
            type="select"
            options={[
              { value: 'cluster-info', label: 'Cluster Info' },
              { value: 'node-info', label: 'Node Information' },
              { value: 'resource-usage', label: 'Resource Usage' },
              { value: 'events', label: 'Cluster Events' },
              { value: 'version', label: 'Kubernetes Version' }
            ]}
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Pod Management"
        description="Manage pods - logs, exec, port-forward"
      >
        <div className="space-y-4">
          <FormField
            label="Pod Name"
            placeholder="my-pod-12345"
            required
          />
          <FormField
            label="Container Name (Optional)"
            placeholder="main-container"
          />
          <FormField
            label="Action"
            type="select"
            options={[
              { value: 'logs', label: 'View Logs' },
              { value: 'exec', label: 'Execute Command' },
              { value: 'port-forward', label: 'Port Forward' },
              { value: 'describe', label: 'Describe Pod' }
            ]}
            required
          />
          <FormField
            label="Command (for exec)"
            placeholder="/bin/bash, ls -la, etc."
          />
          <FormField
            label="Port Mapping (for port-forward)"
            placeholder="8080:80"
          />
        </div>
      </TaskCard>
    </div>
  );
}