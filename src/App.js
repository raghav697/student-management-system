import React, { useState, useEffect } from 'react';
import './App.css';
import AddStudent from './components/AddStudent';
import StudentList from './components/StudentList';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('view');
  const [message, setMessage] = useState('');

  const API_BASE_URL = 'http://localhost:8080/api/students';

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/view`);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      showMessage('Error fetching students', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async (studentData) => {
    try {
      const endpoint = studentData.type === 'Full-Time' 
        ? `${API_BASE_URL}/add-fulltime`
        : `${API_BASE_URL}/add-parttime`;

      const payload = studentData.type === 'Full-Time'
        ? {
            name: studentData.name,
            age: parseInt(studentData.age),
            fees: parseFloat(studentData.fees)
          }
        : {
            name: studentData.name,
            age: parseInt(studentData.age),
            hours: parseInt(studentData.hours)
          };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      
      if (result.success) {
        showMessage(`${result.message}`, 'success');
        fetchStudents();
        setActiveTab('view');
      } else {
        showMessage(`Error: ${result.error}`, 'error');
      }
    } catch (error) {
      showMessage('Error adding student', 'error');
    }
  };

  const handleRemoveStudent = async (id) => {
    if (window.confirm('Are you sure you want to remove this student?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/remove`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ id }),
        });

        const result = await response.json();
        
        if (result.success) {
          showMessage('Student removed successfully', 'success');
          fetchStudents();
        } else {
          showMessage(`Error: ${result.error}`, 'error');
        }
      } catch (error) {
        showMessage('Error removing student', 'error');
      }
    }
  };

  const handleSortStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/sort`);
      const data = await response.json();
      setStudents(data);
      showMessage('Students sorted by name', 'success');
    } catch (error) {
      showMessage('Error sorting students', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (msg, type) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>📚 Student Management System</h1>
          <p>Manage your student database efficiently</p>
        </header>

        {message && (
          <div className={`message message-${message.includes('Error') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'view' ? 'active' : ''}`}
            onClick={() => setActiveTab('view')}
          >
            👥 View Students
          </button>
          <button
            className={`tab-button ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            ➕ Add Student
          </button>
        </div>

        <div className="content">
          {activeTab === 'view' && (
            <div className="view-section">
              <div className="section-header">
                <h2>All Students</h2>
                <button 
                  className="sort-button"
                  onClick={handleSortStudents}
                  disabled={loading}
                >
                  🔤 Sort by Name
                </button>
              </div>
              <StudentList 
                students={students}
                loading={loading}
                onRemove={handleRemoveStudent}
                onRefresh={fetchStudents}
              />
            </div>
          )}

          {activeTab === 'add' && (
            <div className="add-section">
              <h2>Add New Student</h2>
              <AddStudent onSubmit={handleAddStudent} />
            </div>
          )}
        </div>

        <footer className="footer">
          <p>© 2026 Student Management System | Built with React & Spring Backend</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
