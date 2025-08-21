import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Play, CheckCircle, XCircle, Info } from 'lucide-react';

interface TaskCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  onExecute?: () => Promise<void> | void;
  isLoading?: boolean;
  result?: {
    type: 'success' | 'error' | 'info';
    message: string;
    data?: string;
  };
}

export default function TaskCard({ 
  title, 
  description, 
  children, 
  onExecute, 
  isLoading = false,
  result 
}: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getResultIcon = () => {
    if (!result) return null;
    switch (result.type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-400" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-400" />;
    }
  };

  const getResultColors = () => {
    if (!result) return '';
    switch (result.type) {
      case 'success':
        return 'bg-green-900/20 border-green-500/50 text-green-300';
      case 'error':
        return 'bg-red-900/20 border-red-500/50 text-red-300';
      case 'info':
        return 'bg-blue-900/20 border-blue-500/50 text-blue-300';
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-gray-600 transition-all duration-200">
      <div 
        className="p-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
            <p className="text-gray-400 text-sm">{description}</p>
          </div>
          <div className="flex items-center space-x-2">
            {result && getResultIcon()}
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-700 p-4 space-y-4">
          {children}
          
          {onExecute && (
            <button
              onClick={onExecute}
              disabled={isLoading}
              className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg font-medium transition-colors duration-200"
            >
              <Play className="w-4 h-4 mr-2" />
              {isLoading ? 'Executing...' : 'Execute'}
            </button>
          )}

          {result && (
            <div className={`p-4 rounded-lg border ${getResultColors()}`}>
              <div className="flex items-center mb-2">
                {getResultIcon()}
                <span className="ml-2 font-medium">{result.message}</span>
              </div>
              {result.data && (
                <pre className="mt-2 text-sm bg-gray-900/50 p-3 rounded overflow-x-auto">
                  <code>{result.data}</code>
                </pre>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}