import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';

const FacultyMarks = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [maxMarks, setMaxMarks] = useState(100);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (selectedSubject) {
      fetchStudents();
    }
  }, [selectedSubject]);

  const fetchSubjects = async () => {
    try {
      const response = await api.get('/subjects');
      // Filter subjects assigned to this faculty
      const assignedSubjects = response.data.filter(subject =>
        subject.assignedFaculty.some(fac => {
          const facId = typeof fac === 'object' ? fac._id : fac;
          const userId = user.id || user._id;
          return facId === userId || facId.toString() === userId.toString();
        })
      );
      setSubjects(assignedSubjects);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await api.get('/users?role=Student');
      setStudents(response.data);
      // Initialize marks object
      const initMarks = {};
      response.data.forEach(student => {
        initMarks[student._id] = '';
      });
      setMarks(initMarks);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleMarksChange = (studentId, value) => {
    setMarks(prev => ({
      ...prev,
      [studentId]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSubject) {
      setMessage({ type: 'error', text: 'Please select a subject' });
      return;
    }

    setSubmitting(true);
    setMessage('');

    try {
      const promises = Object.entries(marks)
        .filter(([_, markValue]) => markValue !== '' && markValue !== null)
        .map(([studentId, markValue]) =>
          api.post('/marks', {
            studentId,
            subjectId: selectedSubject,
            marks: parseFloat(markValue),
            maxMarks: parseFloat(maxMarks),
            assessmentType: 'IA'
          })
        );

      await Promise.all(promises);
      setMessage({ type: 'success', text: 'Marks entered successfully!' });
      // Reset form
      const initMarks = {};
      students.forEach(student => {
        initMarks[student._id] = '';
      });
      setMarks(initMarks);
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Error entering marks'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Enter IA Marks</h2>

      {message && (
        <div className={`mb-4 p-3 rounded ${
          message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Subject
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">-- Select Subject --</option>
            {subjects.map(subject => (
              <option key={subject._id} value={subject._id}>
                {subject.subjectName} ({subject.code})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Maximum Marks
          </label>
          <input
            type="number"
            value={maxMarks}
            onChange={(e) => setMaxMarks(e.target.value)}
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {selectedSubject && students.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter Marks for Students
            </label>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="max-h-96 overflow-y-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Student Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Email
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        Marks
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {students.map(student => (
                      <tr key={student._id}>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          {student.name}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          {student.email}
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            value={marks[student._id] || ''}
                            onChange={(e) => handleMarksChange(student._id, e.target.value)}
                            min="0"
                            max={maxMarks}
                            placeholder="Enter marks"
                            className="w-24 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {selectedSubject && students.length > 0 && (
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Marks'}
          </button>
        )}
      </form>
    </div>
  );
};

export default FacultyMarks;

