import React, { useState, useEffect } from 'react';
import { Issue, User } from '../types';
import Map from '../components/Map';
import IssueCard from '../components/IssueCard';
import Timeline from '../components/Timeline';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { 
  Users, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  TrendingUp,
  Filter,
  Search,
  User as UserIcon,
  Wrench
} from 'lucide-react';

const MunicipalDashboard: React.FC = () => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [workers] = useState([
    { id: 'worker1', name: 'Raj Kumar', speciality: 'Roads', activeIssues: 3 },
    { id: 'worker2', name: 'Amit Singh', speciality: 'Sanitation', activeIssues: 5 },
    { id: 'worker3', name: 'Priya Sharma', speciality: 'Electrical', activeIssues: 2 }
  ]);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/issues');
      const data = await response.json();
      setIssues(data);
    } catch (error) {
      console.error('Error fetching issues:', error);
      // Mock data for demo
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

  const handleAssignWorker = async (issueId: string, workerId: string) => {
    try {
      const response = await fetch(`http://localhost:5000/api/issues/${issueId}/assign`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assignedTo: workerId })
      });
      
      if (response.ok) {
        const updatedIssue = await response.json();
        setIssues(prev => prev.map(issue => 
          issue.id === issueId ? updatedIssue : issue
        ));
        setSelectedIssue(updatedIssue);
      }
    } catch (error) {
      console.error('Error assigning worker:', error);
    }
  };

  const handleUpdateStatus = async (issueId: string, status: Issue['status'], afterImage?: string) => {
    try {
      const response = await fetch(`http://localhost:5000/api/issues/${issueId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, afterImage })
      });
      
      if (response.ok) {
        const updatedIssue = await response.json();
        setIssues(prev => prev.map(issue => 
          issue.id === issueId ? updatedIssue : issue
        ));
        setSelectedIssue(updatedIssue);
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const filteredIssues = issues.filter(issue => {
    const matchesFilter = filter === 'all' || issue.status === filter;
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: issues.length,
    reported: issues.filter(i => i.status === 'reported').length,
    inProgress: issues.filter(i => i.status === 'in_progress').length,
    resolved: issues.filter(i => i.status === 'resolved').length
  };

  const IssueDetailsPanel = () => {
    if (!selectedIssue) return null;

    const availableWorkers = workers.filter(w => 
      w.speciality.toLowerCase().includes(selectedIssue.category) ||
      selectedIssue.category === 'other'
    );

    return (
      <div className="space-y-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Issue Details</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600">Title</label>
              <p className="font-medium">{selectedIssue.title}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Description</label>
              <p>{selectedIssue.description}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Category</label>
              <p className="capitalize">{selectedIssue.category}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Current Status</label>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                selectedIssue.status === 'resolved' ? 'bg-green-100 text-green-800' :
                selectedIssue.status === 'in_progress' ? 'bg-orange-100 text-orange-800' :
                selectedIssue.status === 'assigned' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {selectedIssue.status.replace('_', ' ')}
              </span>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Upvotes</label>
              <p>{selectedIssue.upvotes} citizens support this issue</p>
            </div>
          </div>
        </div>

        {/* Worker Assignment */}
        {selectedIssue.status === 'reported' && (
          <div className="card">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <UserIcon className="w-5 h-5" />
              Assign Worker
            </h3>
            <div className="space-y-3">
              {availableWorkers.map(worker => (
                <div key={worker.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <div className="font-medium">{worker.name}</div>
                    <div className="text-sm text-gray-600">{worker.speciality} • {worker.activeIssues} active</div>
                  </div>
                  <button
                    onClick={() => handleAssignWorker(selectedIssue.id, worker.id)}
                    className="btn-primary text-sm"
                  >
                    Assign
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Status Update */}
        {selectedIssue.status !== 'resolved' && (
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Update Status</h3>
            <div className="space-y-3">
              {selectedIssue.status === 'assigned' && (
                <button
                  onClick={() => handleUpdateStatus(selectedIssue.id, 'in_progress')}
                  className="w-full btn-primary"
                >
                  <Wrench className="w-4 h-4 mr-2" />
                  Mark as In Progress
                </button>
              )}
              
              {selectedIssue.status === 'in_progress' && (
                <div>
                  <input
                    type="url"
                    placeholder="After image URL (optional)"
                    className="input-field mb-3"
                    id="afterImage"
                  />
                  <button
                    onClick={() => {
                      const afterImage = (document.getElementById('afterImage') as HTMLInputElement)?.value;
                      handleUpdateStatus(selectedIssue.id, 'resolved', afterImage);
                    }}
                    className="w-full btn-primary"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Mark as Resolved
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Timeline */}
        <Timeline issue={selectedIssue} />

        {/* Before/After Slider */}
        {selectedIssue.status === 'resolved' && selectedIssue.afterImage && (
          <BeforeAfterSlider
            beforeImage={selectedIssue.beforeImage || ''}
            afterImage={selectedIssue.afterImage}
            title={selectedIssue.title}
          />
        )}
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
              <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Municipal Command Center</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-blue-50 border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total Issues</p>
                <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          
          <div className="card bg-yellow-50 border-yellow-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600 font-medium">Reported</p>
                <p className="text-2xl font-bold text-yellow-900">{stats.reported}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
          
          <div className="card bg-orange-50 border-orange-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">In Progress</p>
                <p className="text-2xl font-bold text-orange-900">{stats.inProgress}</p>
              </div>
              <Wrench className="w-8 h-8 text-orange-500" />
            </div>
          </div>
          
          <div className="card bg-green-50 border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Resolved</p>
                <p className="text-2xl font-bold text-green-900">{stats.resolved}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map and Issues List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map */}
            <div className="card p-4">
              <h2 className="text-lg font-semibold mb-4">Issue Map</h2>
              <div className="h-96">
                <Map 
                  issues={issues}
                  onIssueClick={setSelectedIssue}
                />
              </div>
            </div>

            {/* Issues List */}
            <div className="card">
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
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

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredIssues.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No issues found</p>
                  </div>
                ) : (
                  filteredIssues.map(issue => (
                    <div 
                      key={issue.id} 
                      onClick={() => setSelectedIssue(issue)}
                      className="cursor-pointer hover:shadow-md transition-shadow duration-200"
                    >
                      <IssueCard
                        issue={issue}
                        showActions={false}
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Issue Details Panel */}
          <div className="lg:col-span-1">
            {selectedIssue ? (
              <IssueDetailsPanel />
            ) : (
              <div className="card">
                <div className="text-center py-12 text-gray-500">
                  <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Select an issue to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MunicipalDashboard;
