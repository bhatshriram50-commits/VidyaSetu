import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import StudentAttendance from '../components/student/StudentAttendance';
import StudentAssignments from '../components/student/StudentAssignments';
import StudentMarks from '../components/student/StudentMarks';
import StudyTips from '../components/student/StudyTips';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('attendance');

  const tabs = [
    { id: 'attendance', label: 'Attendance' },
    { id: 'assignments', label: 'Assignments' },
    { id: 'marks', label: 'IA Marks' },
    { id: 'tips', label: 'Study Tips' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Student Dashboard</h1>
        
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
          {activeTab === 'attendance' && <StudentAttendance />}
          {activeTab === 'assignments' && <StudentAssignments />}
          {activeTab === 'marks' && <StudentMarks />}
          {activeTab === 'tips' && <StudyTips />}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;

