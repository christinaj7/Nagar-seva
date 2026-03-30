import React from 'react';
import { Issue } from '../types';
import { CheckCircle, Clock, User, Wrench, CheckSquare } from 'lucide-react';

interface TimelineProps {
  issue: Issue;
}

const Timeline: React.FC<TimelineProps> = ({ issue }) => {
  const timelineSteps = [
    {
      key: 'reported',
      label: 'Reported',
      icon: CheckCircle,
      completed: true,
      timestamp: issue.reportedAt,
      description: 'Issue reported by citizen'
    },
    {
      key: 'assigned',
      label: 'Assigned',
      icon: User,
      completed: ['assigned', 'in_progress', 'resolved'].includes(issue.status),
      timestamp: issue.assignedTo ? new Date().toISOString() : null,
      description: issue.assignedTo ? `Assigned to ${issue.assignedTo}` : 'Waiting for assignment'
    },
    {
      key: 'in_progress',
      label: 'In Progress',
      icon: Wrench,
      completed: ['in_progress', 'resolved'].includes(issue.status),
      timestamp: issue.status === 'in_progress' ? new Date().toISOString() : null,
      description: 'Work in progress'
    },
    {
      key: 'resolved',
      label: 'Resolved',
      icon: CheckSquare,
      completed: issue.status === 'resolved',
      timestamp: issue.resolvedAt,
      description: 'Issue successfully resolved'
    }
  ];

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCurrentStepIndex = () => {
    const stepIndex = timelineSteps.findIndex(step => step.key === issue.status);
    return stepIndex === -1 ? 0 : stepIndex;
  };

  const currentStepIndex = getCurrentStepIndex();

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <h3 className="text-lg font-semibold mb-6 text-gray-900">Issue Timeline</h3>
      
      <div className="relative">
        {/* Progress line */}
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gray-200">
          <div 
            className="w-full bg-primary-500 transition-all duration-500"
            style={{ height: `${(currentStepIndex / (timelineSteps.length - 1)) * 100}%` }}
          />
        </div>

        {/* Timeline steps */}
        <div className="space-y-8">
          {timelineSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStepIndex;
            const isCompleted = step.completed;
            
            return (
              <div key={step.key} className="relative flex items-start gap-4">
                {/* Icon circle */}
                <div className={`
                  relative z-10 w-12 h-12 rounded-full flex items-center justify-center
                  transition-all duration-300
                  ${isCompleted 
                    ? 'bg-primary-500 text-white shadow-lg' 
                    : isActive
                    ? 'bg-primary-100 text-primary-600 ring-4 ring-primary-200'
                    : 'bg-gray-100 text-gray-400'
                  }
                `}>
                  <Icon className="w-5 h-5" />
                  {isActive && (
                    <div className="absolute inset-0 rounded-full bg-primary-500 animate-ping opacity-20" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`font-medium ${
                      isActive ? 'text-primary-600' : isCompleted ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {step.label}
                    </h4>
                    {step.timestamp && (
                      <span className="text-sm text-gray-500">
                        {formatDate(step.timestamp)}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm ${
                    isActive ? 'text-primary-600' : isCompleted ? 'text-gray-700' : 'text-gray-500'
                  }`}>
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Animated progress indicator */}
      {issue.status !== 'resolved' && (
        <div className="mt-8 p-4 bg-primary-50 rounded-lg border border-primary-200">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            <p className="text-sm text-primary-700 font-medium">
              {issue.status === 'reported' && 'Waiting for municipal assignment...'}
              {issue.status === 'assigned' && 'Worker assigned, starting work soon...'}
              {issue.status === 'in_progress' && 'Work in progress, estimated completion soon...'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Timeline;
