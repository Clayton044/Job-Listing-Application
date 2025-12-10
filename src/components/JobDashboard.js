// src/components/JobDashboard.js
import React, { useState } from 'react';
import JobCard from './JobCard'; // Import the JobCard component

// Import the JSON data directly
import jsonData from '../data.json';

const JobDashboard = () => {
  const [jobs] = useState(jsonData.job_postings); // Use the imported JSON data
  const [selectedJob, setSelectedJob] = useState(null); // State to hold the clicked job

  // Function to handle job card click
  const handleJobClick = (job) => {
    setSelectedJob(job);
    // Scroll to the selected job card details
    setTimeout(() => {
        const element = document.getElementById('selected-job');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">Job Listings Dashboard</h1>

        {/* Job List Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {jobs.map((job, index) => (
            <div
              key={index}
              onClick={() => handleJobClick(job)}
              className="bg-white rounded-lg p-4 shadow cursor-pointer hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transform hover:-translate-y-1" // Added more color and animation
            >
              <h3 className="font-bold text-lg text-gray-800">{job.title}</h3>
              <p className="text-gray-600 text-sm">{job.company}</p>
              <p className="text-gray-500 text-xs mt-1 truncate">{job.description}</p>
            </div>
          ))}
        </div>

        {/* Selected Job Detail Section */}
        {selectedJob && (
          <div id="selected-job" className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Selected Job Details</h2>
            <JobCard job={selectedJob} />
          </div>
        )}

        {/* Fallback if no job is selected */}
        {!selectedJob && (
          <div className="text-center text-gray-500 mt-12">
            <p>Please click on a job from the list above to view its details.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDashboard;