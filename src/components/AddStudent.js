import React, { useState } from 'react';
import './AddStudent.css';

function AddStudent({ onSubmit }) {
  const [formData, setFormData] = useState({
    type: 'Full-Time',
    name: '',
    age: '',
    fees: '',
    hours: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.age || formData.age < 1 || formData.age > 120) {
      newErrors.age = 'Age must be between 1 and 120';
    }

    if (formData.type === 'Full-Time') {
      if (!formData.fees || formData.fees < 0) {
        newErrors.fees = 'Fees must be a positive number';
      }
    } else {
      if (!formData.hours || formData.hours < 0 || formData.hours > 168) {
        newErrors.hours = 'Hours must be between 0 and 168';
      }
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
    setFormData({
      type: 'Full-Time',
      name: '',
      age: '',
      fees: '',
      hours: '',
    });
  };

  return (
    <form className="add-student-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="type">👤 Student Type</label>
        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="form-control"
        >
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="name">📝 Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`form-control ${errors.name ? 'error' : ''}`}
          placeholder="Enter student name"
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="age">🎂 Age</label>
        <input
          type="number"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          className={`form-control ${errors.age ? 'error' : ''}`}
          placeholder="Enter age"
          min="1"
          max="120"
        />
        {errors.age && <span className="error-message">{errors.age}</span>}
      </div>

      {formData.type === 'Full-Time' && (
        <div className="form-group">
          <label htmlFor="fees">💰 Fees</label>
          <input
            type="number"
            id="fees"
            name="fees"
            value={formData.fees}
            onChange={handleChange}
            className={`form-control ${errors.fees ? 'error' : ''}`}
            placeholder="Enter fees"
            step="0.01"
            min="0"
          />
          {errors.fees && <span className="error-message">{errors.fees}</span>}
        </div>
      )}

      {formData.type === 'Part-Time' && (
        <div className="form-group">
          <label htmlFor="hours">⏰ Hours per Week</label>
          <input
            type="number"
            id="hours"
            name="hours"
            value={formData.hours}
            onChange={handleChange}
            className={`form-control ${errors.hours ? 'error' : ''}`}
            placeholder="Enter hours per week"
            min="0"
            max="168"
          />
          {errors.hours && <span className="error-message">{errors.hours}</span>}
        </div>
      )}

      <button type="submit" className="submit-button">
        ✅ Add Student
      </button>
    </form>
  );
}

export default AddStudent;
