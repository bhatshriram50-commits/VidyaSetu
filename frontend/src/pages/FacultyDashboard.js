import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import FacultyAttendance from '../components/faculty/FacultyAttendance';
import FacultyAssignments from '../components/faculty/FacultyAssignments';
import FacultyMarks from '../components/faculty/FacultyMarks';

const FacultyDashboard = () => {
  const [activeTab, setActiveTab] = useState('attendance');

  const tabs = [
    { id: 'attendance', label: 'Mark Attendance' },
    { id: 'assignments', label: 'Assignments' },
    { id: 'marks', label: 'Enter Marks' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Faculty Dashboard</h1>
        
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="flex border-b">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-medium transition ${
                  activeTab === tab.id
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow p-6">
          {activeTab === 'attendance' && <FacultyAttendance />}
          {activeTab === 'assignments' && <FacultyAssignments />}
          {activeTab === 'marks' && <FacultyMarks />}
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;

