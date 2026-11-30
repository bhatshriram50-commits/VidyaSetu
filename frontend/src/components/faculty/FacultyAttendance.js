import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';

const FacultyAttendance = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [students, setStudents] = useState([]);
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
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
      // Initialize attendance object
      const initAttendance = {};
      response.data.forEach(student => {
        initAttendance[student._id] = 'Present';
      });
      setAttendance(initAttendance);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleAttendanceChange = (studentId, status) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status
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
      const attendanceList = students.map(student => ({
        studentId: student._id,
        status: attendance[student._id] || 'Present'
      }));

      await api.post('/attendance/bulk', {
        subjectId: selectedSubject,
        date: attendanceDate,
        attendanceList
      });

      setMessage({ type: 'success', text: 'Attendance marked successfully!' });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Error marking attendance'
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
      <h2 className="text-2xl font-bold mb-4">Mark Attendance</h2>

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
            Date
          </label>
          <input
            type="date"
            value={attendanceDate}
            onChange={(e) => setAttendanceDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {selectedSubject && students.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mark Attendance for Students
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
                        Status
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
                        <td className="px-4 py-3 text-center">
                          <div className="flex justify-center gap-4">
                            <label className="inline-flex items-center">
                              <input
                                type="radio"
                                name={`attendance-${student._id}`}
                                value="Present"
                                checked={attendance[student._id] === 'Present'}
                                onChange={() => handleAttendanceChange(student._id, 'Present')}
                                className="form-radio text-green-600"
                              />
                              <span className="ml-2 text-sm text-gray-700">Present</span>
                            </label>
                            <label className="inline-flex items-center">
                              <input
                                type="radio"
                                name={`attendance-${student._id}`}
                                value="Absent"
                                checked={attendance[student._id] === 'Absent'}
                                onChange={() => handleAttendanceChange(student._id, 'Absent')}
                                className="form-radio text-red-600"
                              />
                              <span className="ml-2 text-sm text-gray-700">Absent</span>
                            </label>
                          </div>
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
            {submitting ? 'Submitting...' : 'Submit Attendance'}
          </button>
        )}
      </form>
    </div>
  );
};

export default FacultyAttendance;

