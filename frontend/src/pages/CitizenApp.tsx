import React, { useState, useEffect } from 'react';
import { Issue, User, CreateIssueRequest } from '../types';
import Map from '../components/Map';
import IssueCard from '../components/IssueCard';
import Timeline from '../components/Timeline';
import Gamification from '../components/Gamification';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { 
  Plus, 
  MapPin, 
  Camera, 
  X, 
  Filter, 
  Search,
  Trophy,
  Clock,
  CheckCircle
} from 'lucide-react';

const CitizenApp: React.FC = () => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showGamification, setShowGamification] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>({
    id: 'citizen1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    type: 'citizen',
    points: 150,
    badges: ['First Report', 'Active Citizen'],
    reports: 3
  });
  const [leaderboard, setLeaderboard] = useState<User[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock API calls
  useEffect(() => {
    // Fetch initial data
    fetchIssues();
    fetchLeaderboard();
  }, []);

  const fetchIssues = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/issues');
      const data = await response.json();
      setIssues(data);
    } catch (error) {
      console.error('Error fetching issues:', error);
      // Use mock data for demo
      setIssues([
        {
          id: '1',
          title: 'Large pothole on Main Street',
          description: 'Dangerous pothole causing traffic issues',
          category: 'pothole',
          status: 'reported',
          location: { lat: 19.0760, lng: 72.8777 },
          reportedBy: 'citizen1',
          reportedAt: new Date().toISOString(),
          imageUrl: 'https://via.placeholder.com/300x200?text=Pothole+Image',
          upvotes: 5,
          assignedTo: undefined,
          resolvedAt: undefined,
          beforeImage: 'https://via.placeholder.com/300x200?text=Before+Repair',
          afterImage: undefined
        }
      ]);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/leaderboard');
      const data = await response.json();
      setLeaderboard(data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  const handleReportIssue = async (formData: CreateIssueRequest) => {
    try {
      const response = await fetch('http://localhost:5000/api/issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        const newIssue = await response.json();
        setIssues(prev => [newIssue, ...prev]);
        setShowReportModal(false);
        setSelectedLocation(null);
        
        // Update user points
        setCurrentUser(prev => ({
          ...prev,
          points: prev.points + 10,
          reports: prev.reports + 1
        }));
      }
    } catch (error) {
      console.error('Error reporting issue:', error);
    }
  };

  const handleUpvote = async (issueId: string) => {
    try {
      const response = await fetch(`http://localhost:5000/api/issues/${issueId}/upvote`, {
        method: 'PUT'
      });
      
      if (response.ok) {
        const updatedIssue = await response.json();
        setIssues(prev => prev.map(issue => 
          issue.id === issueId ? updatedIssue : issue
        ));
      }
    } catch (error) {
      console.error('Error upvoting issue:', error);
    }
  };

  const filteredIssues = issues.filter(issue => {
    const matchesFilter = filter === 'all' || issue.status === filter;
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const ReportIssueModal = () => {
    const [formData, setFormData] = useState({
      title: '',
      description: '',
      category: 'pothole' as Issue['category'],
      imageUrl: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedLocation) return;
      
      handleReportIssue({
        ...formData,
        location: selectedLocation,
        reportedBy: currentUser.id
      });
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Report New Issue</h2>
              <button 
                onClick={() => setShowReportModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedLocation && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-700">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Location selected: {selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Issue Title</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Brief description of the issue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  className="input-field"
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as Issue['category'] }))}
                >
                  <option value="pothole">🚧 Pothole</option>
                  <option value="garbage">🗑️ Garbage</option>
                  <option value="streetlight">💡 Streetlight</option>
                  <option value="water">💧 Water Issue</option>
                  <option value="other">📍 Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  required
                  className="input-field"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Detailed description of the issue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Image URL (optional)</label>
                <input
                  type="url"
                  className="input-field"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <button
                type="submit"
                disabled={!selectedLocation}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Camera className="w-4 h-4 mr-2" />
                Report Issue
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">NAGAR-SEVA</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowGamification(true)}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition-colors"
              >
                <Trophy className="w-4 h-4" />
                <span className="font-medium">{currentUser.points} pts</span>
              </button>
              
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full" />
                <span className="font-medium">{currentUser.name}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Issue Map</h2>
              <button
                onClick={() => setShowReportModal(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Report Issue
              </button>
            </div>
            
            <div className="h-96 bg-white rounded-lg shadow-lg p-4">
              <Map 
                issues={issues}
                onIssueClick={setSelectedIssue}
                onMapClick={(lat, lng) => setSelectedLocation({ lat, lng })}
                showReportButton={!showReportModal}
              />
            </div>

            {/* Selected Issue Timeline */}
            {selectedIssue && (
              <Timeline issue={selectedIssue} />
            )}

            {/* Before/After Slider for Resolved Issues */}
            {selectedIssue && selectedIssue.status === 'resolved' && selectedIssue.afterImage && (
              <BeforeAfterSlider
                beforeImage={selectedIssue.beforeImage || ''}
                afterImage={selectedIssue.afterImage}
                title={selectedIssue.title}
              />
            )}
          </div>

          {/* Issues List */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search issues..."
                  className="input-field pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <select
                className="input-field sm:w-40"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="reported">Reported</option>
                <option value="assigned">Assigned</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {filteredIssues.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No issues found</p>
                </div>
              ) : (
                filteredIssues.map(issue => (
                  <div key={issue.id} onClick={() => setSelectedIssue(issue)}>
                    <IssueCard
                      issue={issue}
                      onUpvote={handleUpvote}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      {showReportModal && <ReportIssueModal />}
      
      {showGamification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Your Progress</h2>
                <button 
                  onClick={() => setShowGamification(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <Gamification user={currentUser} leaderboard={leaderboard} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CitizenApp;
