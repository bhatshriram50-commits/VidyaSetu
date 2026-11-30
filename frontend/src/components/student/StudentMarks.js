import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';

const StudentMarks = () => {
  const { user } = useAuth();
  const [marks, setMarks] = useState([]);
  const [averages, setAverages] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMarks();
  }, []);

  const fetchMarks = async () => {
    try {
      const studentId = user.id || user._id;
      const response = await api.get(`/marks/student/${studentId}`);
      const marksData = response.data;
      setMarks(marksData);

      // Fetch averages for each subject
      const avgPromises = marksData.map(mark =>
        api.get(`/marks/subject/${mark.subjectId._id}/average`)
      );
      const avgResponses = await Promise.all(avgPromises);
      
      const avgMap = {};
      marksData.forEach((mark, index) => {
        avgMap[mark.subjectId._id] = avgResponses[index].data.average;
      });
      setAverages(avgMap);
    } catch (error) {
      console.error('Error fetching marks:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPercentage = (marks, maxMarks) => {
    return ((marks / maxMarks) * 100).toFixed(2);
  };

  const isBelowAverage = (mark) => {
    const subjectId = mark.subjectId._id;
    const average = averages[subjectId];
    if (!average) return false;
    const studentPercentage = getPercentage(mark.marks, mark.maxMarks);
    return parseFloat(studentPercentage) < parseFloat(average);
  };

  if (loading) {
    return <div className="text-center py-8">Loading marks...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Internal Assessment Marks</h2>
      
      {marks.length === 0 ? (
        <p className="text-gray-600">No marks found.</p>
      ) : (
        <div className="space-y-4">
          {marks.map((mark) => {
            const percentage = getPercentage(mark.marks, mark.maxMarks);
            const belowAvg = isBelowAverage(mark);
            const average = averages[mark.subjectId._id] || 0;

            return (
              <div key={mark._id} className="border border-gray-200 rounded-lg p-4">
                {belowAvg && (
                  <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-3 mb-3">
                    <p className="font-semibold">⚠️ Warning: Your marks are below the subject average!</p>
                    <p className="text-sm mt-1">
                      Your percentage: {percentage}% | Subject Average: {average.toFixed(2)}%
                    </p>
                    <p className="text-sm mt-1">Please focus on improving your performance in this subject.</p>
                  </div>
                )}
                
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {mark.subjectId?.subjectName}
                    </h3>
                    <p className="text-sm text-gray-500">{mark.subjectId?.code}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600">
                      {mark.marks}/{mark.maxMarks}
                    </p>
                    <p className="text-sm text-gray-500">Percentage: {percentage}%</p>
                    {average > 0 && (
                      <p className="text-xs text-gray-400 mt-1">
                        Avg: {average.toFixed(2)}%
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default StudentMarks;

