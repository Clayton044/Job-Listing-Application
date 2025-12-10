// src/components/JobCard.js
import React from 'react';

import image1 from '../assets/1.png';
import image2 from '../assets/2.png';
import image3 from '../assets/3.png';
import image4 from '../assets/4.png';
import image5 from '../assets/5.png';

const imageMap = {
  "Social media manager": image1,
  "Web developer": image2,
  "Graphic designer": image3,
  "Data analyst": image4,
  "Customer support specialist": image5,
};
// import manImage from '../assets/man.png';

const JobCard = ({ job }) => {
  // Fallback image in case the job doesn't have one
  const avatarImage = imageMap[job.title] || "https://via.placeholder.com/150";

  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 max-w-7xl mx-auto"> {/* Changed max-w-3xl to max-w-4xl */}
      {/* Header Section with Avatar, Title, and Company */}
      <div className="flex items-start gap-4 mb-6">
        <img 
          src={avatarImage} 
          alt="Company" 
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h2 className="text-xl font-bold text-gray-800">{job.title}</h2>
          <p className="text-gray-500 mt-1">
            {job.company} • {job.about.location}
          </p>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"> {/* Changed to grid-cols-3 */}
        {/* Left Column - Span 2 columns on large screens */}
        <div className="lg:col-span-2"> {/* Added col-span-2 */}
          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed text-left">
              {job.description}
            </p>
          </div>

          {/* Responsibilities */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Responsibilities</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1 text-left">
              {job.responsibilities.map((responsibility, index) => (
                <li key={index}>{responsibility}</li>
              ))}
            </ul>
          </div>

          {/* Ideal Candidate */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Ideal Candidate we want</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1 text-left">
              <li>Young({job.ideal_candidate.age}) {job.ideal_candidate.gender} social media manager</li>
              <li><strong>Passionate & Reliable:</strong> Genuine interest in our mission and a strong desire to make a positive impact, responsible, and committed to fulfilling volunteer commitments.</li>
              <li><strong>Adaptable, Team Player & Strong Communication Skills:</strong> Able to work effectively in diverse teams; and contributes positively. Flexible and open to embracing new challenges and shifting priorities; Clear verbal and written communication, active listening, and constructive feedback.</li>
              <li><strong>Respectful:</strong> Embraces diversity, inclusive, and treats others with respect. Abides with all our rules and regulations.</li>
            </ul>
          </div>

          {/* When & Where */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">When & Where</h3>
            <div className="flex items-center text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.995 1.995 0 01-2.828 0l-4.244-4.244a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{job.when_where}</span>
            </div>
          </div>
        </div>

        {/* Right Column - Span 1 column on large screens */}
        <div className="lg:col-span-1"> {/* Added col-span-1 */}
          {/* About Section */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">About</h3>
            <div className="space-y-4 text-sm text-gray-600">
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <div>
                  <p className="font-semibold">Posted On</p>
                  <p>{job.about.posted_on}</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3-3m6 6l-6-6-6 6" />
                </svg>
                <div>
                  <p className="font-semibold">Deadline</p>
                  <p>{job.about.deadline}</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.995 1.995 0 01-2.828 0l-4.244-4.244a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="font-semibold">Location</p>
                  <p>{job.about.location}</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
                </svg>
                <div>
                  <p className="font-semibold">Start Date</p>
                  <p>{job.about.start_date}</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
                </svg>
                <div>
                  <p className="font-semibold">End Date</p>
                  <p>{job.about.end_date}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {job.about.categories.map((category, index) => (
                <span
                  key={index}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    category === "Marketing" ? "bg-orange-100 text-orange-800" :
                    category === "Design" ? "bg-green-100 text-green-800" :
                    category === "IT" ? "bg-blue-100 text-blue-800" :
                    category === "Development" ? "bg-purple-100 text-purple-800" :
                    category === "Data Science" ? "bg-indigo-100 text-indigo-800" :
                    category === "Analytics" ? "bg-teal-100 text-teal-800" :
                    category === "Customer Service" ? "bg-red-100 text-red-800" :
                    category === "Support" ? "bg-yellow-100 text-yellow-800" :
                    "bg-gray-100 text-gray-800"
                  }`}
                >
                  {category}
                </span>
              ))}
            </div>
          </div>

          {/* Required Skills */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.about.required_skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-50 text-blue-800 text-sm font-medium rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;