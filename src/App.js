// src/App.js
import React from 'react';
import JobDashboard from './components/JobDashboard'; // Import the JobDashboard component
import './App.css'; // Keep the default CSS import

function App() {
  return (
    <div className="App">
      {/* Render the JobDashboard component */}
      <JobDashboard />
    </div>
  );
}

export default App;