import React, { useState } from 'react';
import { jobService } from '../services/jobService'; // Importing your new service

const AdminDashboard: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Faculty/Research Positions', // Default valid value
    department: '',
    description: '',
    deadline: '',
    location: 'Nagpur Campus' // Added default location
  });

  const [status, setStatus] = useState({ loading: false, message: '' });

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ loading: true, message: '' });

    try {
      // connecting to the jobService instead of raw axios
      await jobService.create(formData);
      
      setStatus({ loading: false, message: '✅ Job Posted Successfully!' });
      // Reset form
      setFormData({ 
        title: '', 
        category: 'Faculty/Research Positions', 
        department: '', 
        description: '', 
        deadline: '',
        location: 'Nagpur Campus'
      });
    } catch (error) {
      console.error(error);
      setStatus({ loading: false, message: '❌ Failed to post job. Is the backend running?' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">
          Admin Panel - Post New Vacancy
        </h1>

        {status.message && (
          <div className={`p-4 mb-6 rounded ${status.message.includes('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {status.message}
          </div>
        )}

        <form onSubmit={handlePostJob} className="grid grid-cols-1 gap-6">
          
          {/* Job Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Job Title</label>
            <input 
              type="text" 
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g. Assistant Professor in AI"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select 
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
            >
              <option>Faculty/Research Positions</option>
              <option>Academic Administrative Position</option>
              <option>Research Project Positions</option>
              <option>Non Academic Positions</option>
            </select>
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Department/Section</label>
            <input 
              type="text" 
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="e.g. Computer Engineering"
              value={formData.department}
              onChange={e => setFormData({...formData, department: e.target.value})}
              required
            />
          </div>

           {/* Description - Added this back as it was missing in your shared file but needed for the DB */}
           <div>
            <label className="block text-sm font-medium text-gray-700">Job Description</label>
            <textarea 
              rows={4}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="Enter job details..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              required
            />
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Application Deadline</label>
            <input 
              type="date" 
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              value={formData.deadline}
              onChange={e => setFormData({...formData, deadline: e.target.value})}
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={status.loading}
            className="w-full bg-[#491474] text-white font-bold py-3 px-4 rounded hover:bg-[#3a105c] transition disabled:opacity-50"
          >
            {status.loading ? 'Publishing...' : 'PUBLISH JOB POSTING'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;