import React, { useState } from 'react';
import { Search, MapPin, Mail } from 'lucide-react';

// UPDATED INTERFACE: Matches both MongoDB (Real) and Static Data
export interface Job {
  _id?: string;  // MongoDB ID
  id?: number;   // Fallback Static ID
  title: string;
  campus?: string;
  location?: string; // MongoDB often uses 'location'
  type?: string;
  category?: string; // MongoDB uses 'category'
  department: string;
  posted?: string;
  experience?: string;
  description: string;
  reqId?: string;
  deadline?: string;
}

interface JobPortalProps {
  jobs: Job[];
  onApply: (job: Job) => void;
}

const JobPortal: React.FC<JobPortalProps> = ({ jobs, onApply }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", "Faculty/Research Positions", "Academic Administrative Position", "Research Project Positions", "Non Academic Positions"];

  // Filter Logic: Handles both "type" (static) and "category" (database)
  const filteredJobs = jobs.filter(job => {
    // 1. Check Category/Type
    const jobCategory = job.category || job.type || "Uncategorized";
    const matchesCategory = activeCategory === "All" || jobCategory === activeCategory;

    // 2. Check Search Term (Title or Campus/Location)
    const jobLocation = job.campus || job.location || "";
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          jobLocation.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-sm text-gray-500 mb-8">
        Home / Career / <span className="text-[#E54715] font-medium">Current Openings</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-1/4">
          <div className="sticky top-24">
            <div className="bg-[#491474] text-white px-6 py-4 font-bold text-lg rounded-t-lg relative overflow-hidden">
              Job Categories
              <div className="absolute top-0 right-0 w-8 h-8 bg-[#E54715] transform rotate-45 translate-x-4 -translate-y-4"></div>
            </div>
            
            <div className="bg-white shadow-lg rounded-b-lg overflow-hidden border border-gray-100">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-6 py-4 border-b border-gray-100 transition flex items-center justify-between group ${
                    activeCategory === cat 
                      ? "bg-gray-50 text-[#E54715] font-bold border-l-4 border-l-[#E54715]" 
                      : "text-gray-600 hover:bg-gray-50 hover:text-[#491474]"
                  }`}
                >
                  {cat === "Faculty/Research Positions" ? "Faculty Positions" : cat}
                  {activeCategory === cat && (
                    <div className="w-2 h-2 bg-[#E54715] transform rotate-45"></div>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-8 bg-[#F5F5F5] p-6 rounded-lg border-l-4 border-[#491474]">
              <h4 className="font-bold text-[#491474] mb-2">Need Assistance?</h4>
              <p className="text-sm text-gray-600 mb-4">Facing issues with the application form?</p>
              <a href="mailto:support@raisoni.net" className="flex items-center text-sm font-bold text-[#E54715] hover:underline">
                <Mail size={16} className="mr-2" /> careers@raisoni.net
              </a>
            </div>
          </div>
        </div>

        {/* Job List */}
        <div className="lg:w-3/4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {activeCategory === "All" ? "Latest Openings" : `${activeCategory}`}
            </h2>
            <div className="relative w-64">
              <input 
                type="text" 
                placeholder="Search jobs..." 
                className="w-full pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:border-[#491474]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
          </div>

          <div className="space-y-4">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                // CRITICAL FIX: Use _id (Real DB) or id (Static Data) as key
                <div key={job._id || job.id} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col md:flex-row justify-between group">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {/* Show 'Type' or 'Category' */}
                      <span className="bg-purple-100 text-[#491474] text-xs font-bold px-2 py-1 rounded">
                        {job.type || job.category || 'Full Time'}
                      </span>
                      {/* Show 'Campus' or 'Location' */}
                      <span className="text-gray-400 text-xs flex items-center">
                        <MapPin size={12} className="mr-1"/> 
                        {job.campus || job.location || 'Main Campus'}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-[#491474] transition">
                      {job.title}
                    </h3>
                    
                    <div className="mt-2 text-sm text-gray-600 space-y-1">
                      <p><span className="font-semibold">Dept:</span> {job.department}</p>
                      {/* Only render experience if it exists */}
                      {job.experience && (
                        <p><span className="font-semibold">Exp:</span> {job.experience}</p>
                      )}
                      {/* Render Deadline if coming from DB */}
                      {job.deadline && (
                        <p><span className="font-semibold text-red-500">Deadline:</span> {new Date(job.deadline).toLocaleDateString()}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-start md:items-end justify-between">
                    <span className="text-xs text-gray-400 mb-2">
                      Posted: {job.posted ? job.posted : 'Recently'}
                    </span>
                    <button 
                      onClick={() => onApply(job)}
                      className="px-6 py-2 border-2 border-[#E54715] text-[#E54715] font-bold rounded hover:bg-[#E54715] hover:text-white transition w-full md:w-auto"
                    >
                      View & Apply
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
                <p className="text-gray-500">No jobs found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobPortal;