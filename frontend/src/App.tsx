import React, { useState } from 'react';
import CitizenApp from './pages/CitizenApp';
import MunicipalDashboard from './pages/MunicipalDashboard';
import { Shield, Users } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'citizen' | 'municipal'>('citizen');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* View Toggle */}
      <div className="fixed top-20 right-4 z-40">
        <div className="bg-white rounded-lg shadow-lg p-1 flex">
          <button
            onClick={() => setCurrentView('citizen')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors duration-200 ${
              currentView === 'citizen'
                ? 'bg-primary-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Users className="w-4 h-4" />
            Citizen App
          </button>
          <button
            onClick={() => setCurrentView('municipal')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors duration-200 ${
              currentView === 'municipal'
                ? 'bg-red-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Shield className="w-4 h-4" />
            Municipal Dashboard
          </button>
        </div>
      </div>

      {/* Current View */}
      {currentView === 'citizen' ? <CitizenApp /> : <MunicipalDashboard />}
    </div>
  );
};

export default App;
