import React from 'react';
import { Issue } from '../types';
import { MapPin, Clock, User, ThumbsUp, AlertCircle } from 'lucide-react';

interface IssueCardProps {
  issue: Issue;
  onUpvote?: (id: string) => void;
  showActions?: boolean;
}

const IssueCard: React.FC<IssueCardProps> = ({ issue, onUpvote, showActions = true }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reported': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'assigned': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in_progress': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'reported': return 'Reported';
      case 'assigned': return 'Assigned';
      case 'in_progress': return 'In Progress';
      case 'resolved': return 'Resolved';
      default: return 'Unknown';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'pothole': return '🚧';
      case 'garbage': return '🗑️';
      case 'streetlight': return '💡';
      case 'water': return '💧';
      default: return '📍';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="card hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary-500">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getCategoryIcon(issue.category)}</span>
          <div>
            <h3 className="font-semibold text-lg text-gray-900">{issue.title}</h3>
            <p className="text-sm text-gray-600">{issue.description}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(issue.status)}`}>
          {getStatusText(issue.status)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>Location: {issue.location.lat.toFixed(4)}, {issue.location.lng.toFixed(4)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{formatDate(issue.reportedAt)}</span>
        </div>
      </div>

      {issue.imageUrl && (
        <div className="mb-4">
          <img 
            src={issue.imageUrl} 
            alt={issue.title}
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
      )}

      {issue.assignedTo && (
        <div className="flex items-center gap-2 text-sm text-blue-600 mb-4">
          <User className="w-4 h-4" />
          <span>Assigned to: {issue.assignedTo}</span>
        </div>
      )}

      {showActions && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <button
            onClick={() => onUpvote?.(issue.id)}
            className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <ThumbsUp className="w-4 h-4" />
            <span className="text-sm font-medium">{issue.upvotes}</span>
          </button>
          
          {issue.status === 'resolved' && issue.afterImage && (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <AlertCircle className="w-4 h-4" />
              <span>View Before/After</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default IssueCard;
