import React from 'react';
import './StudentList.css';

function StudentList({ students, loading, onRemove, onRefresh }) {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading students...</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>No Students Found</h3>
        <p>Start by adding your first student!</p>
        <button className="refresh-button" onClick={onRefresh}>
          🔄 Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="student-list">
      <div className="table-wrapper">
        <table className="students-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Type</th>
              <th>Details</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className={`student-row student-${student.type.toLowerCase().replace('-', '')}`}>
                <td className="id-cell">{student.id}</td>
                <td className="name-cell">{student.name}</td>
                <td className="age-cell">{student.age}</td>
                <td className="type-cell">
                  <span className={`badge badge-${student.type === 'Full-Time' ? 'fulltime' : 'parttime'}`}>
                    {student.type}
                  </span>
                </td>
                <td className="details-cell">
                  {student.type === 'Full-Time' ? (
                    <span className="detail-value">💰 ${student.fees.toFixed(2)}</span>
                  ) : (
                    <span className="detail-value">⏰ {student.hours} hrs/week</span>
                  )}
                </td>
                <td className="actions-cell">
                  <button
                    className="delete-button"
                    onClick={() => onRemove(student.id)}
                    title="Delete student"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="list-footer">
        <div className="stats">
          <div className="stat">
            <span className="stat-label">Total Students:</span>
            <span className="stat-value">{students.length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Full-Time:</span>
            <span className="stat-value">
              {students.filter(s => s.type === 'Full-Time').length}
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">Part-Time:</span>
            <span className="stat-value">
              {students.filter(s => s.type === 'Part-Time').length}
            </span>
          </div>
        </div>
        <button className="refresh-button" onClick={onRefresh}>
          🔄 Refresh
        </button>
      </div>
    </div>
  );
}

export default StudentList;
