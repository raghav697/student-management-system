# Student Management System - Frontend

A modern React-based frontend for managing students with features to add, view, sort, and remove students.

## Features

✨ **Complete Student Management**
- ✅ Add Full-Time and Part-Time Students
- 👥 View all students in an organized table
- 🔤 Sort students by name
- 🗑️ Remove students from the database
- 📊 Real-time statistics

🎨 **Modern UI/UX**
- Responsive design (works on desktop, tablet, mobile)
- Smooth animations and transitions
- Real-time form validation
- Success/error notifications
- Loading states and empty states

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on `http://localhost:8080`

## Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start the Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Backend API Endpoints

Make sure your Java backend is running with the REST API server:

- `POST /api/students/add-fulltime` - Add full-time student
- `POST /api/students/add-parttime` - Add part-time student
- `POST /api/students/remove` - Remove student
- `GET /api/students/view` - Get all students
- `GET /api/students/sort` - Get students sorted by name

## File Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddStudent.js
│   │   ├── AddStudent.css
│   │   ├── StudentList.js
│   │   └── StudentList.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Component Overview

### App.js
Main component that manages:
- State for students and UI
- API communication
- Tab navigation
- Message notifications

### AddStudent.js
Form component for adding new students:
- Student type selection (Full-Time/Part-Time)
- Form validation
- Dynamic fields based on student type
- Error handling

### StudentList.js
Display component for showing students:
- Responsive table layout
- Student statistics
- Delete functionality
- Refresh data option

## Styling

The application uses custom CSS with:
- Gradient backgrounds
- Smooth transitions and animations
- Mobile-first responsive design
- Accessibility-friendly colors and spacing

## Environment Variables

Currently, the API URL is hardcoded in App.js. To customize:

```javascript
const API_BASE_URL = 'http://localhost:8080/api/students';
```

## Troubleshooting

### CORS Error
If you get CORS errors, ensure the backend includes proper CORS headers.

### API Not Found
Make sure the backend API server is running on `http://localhost:8080`

### Port 3000 Already in Use
```bash
# On Windows
netstat -ano | findstr :3000

# On Mac/Linux
lsof -i :3000
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Student Management System
