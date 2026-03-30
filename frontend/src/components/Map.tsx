import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface MapProps {
  issues: any[];
  onIssueClick?: (issue: any) => void;
  onMapClick?: (lat: number, lng: number) => void;
  showReportButton?: boolean;
}

const Map: React.FC<MapProps> = ({ 
  issues, 
  onIssueClick, 
  onMapClick,
  showReportButton = false 
}) => {
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onMapClick) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Convert pixel coordinates to mock lat/lng
    const lat = 19.0760 + (y - 200) * 0.001;
    const lng = 72.8777 + (x - 300) * 0.001;
    
    onMapClick(lat, lng);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reported': return 'bg-yellow-500';
      case 'assigned': return 'bg-blue-500';
      case 'in_progress': return 'bg-orange-500';
      case 'resolved': return 'bg-green-500';
      default: return 'bg-gray-500';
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

  return (
    <div className="relative w-full h-full bg-gray-100 rounded-lg overflow-hidden">
      {/* Mock map background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50"
        onClick={handleMapClick}
        style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent)
          `,
          backgroundSize: '50px 50px'
        }}
      />
      
      {/* Mock roads */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 right-0 h-8 bg-gray-300 transform -translate-y-1/2" />
        <div className="absolute top-0 bottom-0 left-1/2 w-8 bg-gray-300 transform -translate-x-1/2" />
        <div className="absolute top-1/4 left-1/4 right-1/4 h-4 bg-gray-300 transform -translate-y-1/2" />
        <div className="absolute top-3/4 left-0 right-0 h-4 bg-gray-300 transform -translate-y-1/2" />
      </div>

      {/* Issue pins */}
      {issues.map((issue) => {
        const x = ((issue.location.lng - 72.8777) * 1000) + 300;
        const y = ((issue.location.lat - 19.0760) * 1000) + 200;
        
        return (
          <div
            key={issue.id}
            className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer hover:scale-110 transition-transform duration-200"
            style={{ left: `${x}px`, top: `${y}px` }}
            onClick={(e) => {
              e.stopPropagation();
              onIssueClick?.(issue);
            }}
          >
            <div className="relative">
              <div className={`w-8 h-8 ${getStatusColor(issue.status)} rounded-full flex items-center justify-center text-white shadow-lg animate-pulse-slow`}>
                <span className="text-sm">{getCategoryIcon(issue.category)}</span>
              </div>
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-md text-xs whitespace-nowrap">
                {issue.title.substring(0, 20)}...
              </div>
            </div>
          </div>
        );
      })}

      {/* Current location indicator */}
      <div className="absolute bottom-4 right-4">
        <div className="bg-white rounded-full p-2 shadow-lg">
          <Navigation className="w-5 h-5 text-blue-600" />
        </div>
      </div>

      {/* Report button overlay */}
      {showReportButton && (
        <div className="absolute top-4 left-4">
          <button className="btn-primary">
            <MapPin className="w-4 h-4 mr-2" />
            Report Issue Here
          </button>
        </div>
      )}

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg">
        <h3 className="font-semibold text-sm mb-2">Status Legend</h3>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            <span className="text-xs">Reported</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full" />
            <span className="text-xs">Assigned</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full" />
            <span className="text-xs">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="text-xs">Resolved</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;
