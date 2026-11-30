import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await api.get('/assignments');
      setAssignments(response.data);
    } catch (error) {
      console.error('Error fetching assignments:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading assignments...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">All Assignments</h2>
      
      {assignments.length === 0 ? (
        <p className="text-gray-600">No assignments found.</p>
      ) : (
        <div className="space-y-4">
          {assignments.map((assignment) => (
            <div key={assignment._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-800">{assignment.title}</h3>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {assignment.subjectId?.subjectName} ({assignment.subjectId?.code})
                </span>
              </div>
              {assignment.description && (
                <p className="text-gray-600 mb-2">{assignment.description}</p>
              )}
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>Created by: {assignment.createdBy?.name}</span>
                {assignment.dueDate && (
                  <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentAssignments;

