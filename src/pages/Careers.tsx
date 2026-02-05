import { useEffect, useState } from 'react';
import axios from 'axios';

// Define the shape of a Job
interface Job {
  _id: string;
  title: string;
  category: string;
  department: string;
  deadline: string;
}

const Careers = () => {
  const [jobs, setJobs] = useState<Job[]>([]);

  // Fetch jobs from backend on load
  useEffect(() => {
    axios.get('http://localhost:5000/api/v1/jobs')
      .then(res => setJobs(res.data.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-900">Current Openings</h1>

      {/* Group by Category logic could go here, for now simpler list */}
      <div className="grid gap-6">
        {jobs.map(job => (
          <div key={job._id} className="bg-white border-l-4 border-blue-900 shadow-md p-6 rounded flex justify-between items-center hover:shadow-lg transition">
            
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">{job.category}</span>
              <h2 className="text-2xl font-bold text-gray-800 mt-1">{job.title}</h2>
              <p className="text-gray-600">{job.department}</p>
            </div>

            <div className="text-right">
              <p className="text-sm text-red-500 font-semibold mb-2">
                Deadline: {new Date(job.deadline).toLocaleDateString()}
              </p>
              <button className="bg-blue-900 text-white px-6 py-2 rounded font-bold hover:bg-blue-800">
                Apply Now
              </button>
            </div>

          </div>
        ))}

        {jobs.length === 0 && <p className="text-center text-gray-500">No current openings.</p>}
      </div>
    </div>
  );
};

export default Careers;