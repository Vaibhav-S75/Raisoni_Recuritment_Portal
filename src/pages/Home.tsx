import React from 'react';
import { Search, MapPin, Briefcase, BookOpen, Users, Globe, ArrowRight } from 'lucide-react';
import { LOCATIONS, JOBS_DATA } from '../data';
// DELETE: import { Job } from '../types';

// ADD INTERFACE:
interface Job {
  id: number;
  title: string;
  campus: string;
  type: string;
  department: string;
  posted: string;
  experience: string;
  description: string;
  reqId: string;
}

interface HomeProps {
  setPage: (page: string) => void;
  setSelectedJob: (job: Job) => void;
}
// ... rest of Home.tsx ...

interface HomeProps {
  setPage: (page: string) => void;
  setSelectedJob: (job: Job) => void;
}

const Home: React.FC<HomeProps> = ({ setPage, setSelectedJob }) => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-[#491474] text-white overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white opacity-5"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-[#E54715] opacity-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="lg:w-2/3">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Shape the Future of Education with <span className="text-[#E54715]">Raisoni</span>
            </h1>
            <p className="text-lg text-gray-200 mb-8 max-w-2xl">
              Join a legacy of excellence. We are looking for passionate educators, researchers, and administrators.
            </p>
            
            <div className="bg-white p-2 rounded-lg shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                <select className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#491474] appearance-none cursor-pointer">
                  <option>Select Campus</option>
                  {LOCATIONS.slice(1).map(loc => <option key={loc}>{loc}</option>)}
                </select>
              </div>
              <div className="flex-1 relative">
                <Briefcase className="absolute left-3 top-3 text-gray-400" size={20} />
                <select className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#491474] appearance-none cursor-pointer">
                  <option>Job Category</option>
                  <option>Academic</option>
                  <option>Administrative</option>
                </select>
              </div>
              <button 
                onClick={() => setPage('portal')}
                className="bg-[#E54715] text-white px-8 py-3 rounded font-bold hover:bg-[#c43c12] transition flex items-center justify-center gap-2"
              >
                <Search size={20} />
                Find Jobs
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#491474]">Why Build a Career Here?</h2>
            <div className="w-24 h-1 bg-[#E54715] mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <BookOpen size={40} />, title: "Academic Freedom", desc: "Design your curriculum and lead research projects with full autonomy." },
              { icon: <Globe size={40} />, title: "Global Exposure", desc: "Opportunities for exchange programs and international conferences." },
              { icon: <Users size={40} />, title: "Professional Growth", desc: "Regular faculty development programs and leadership training." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition duration-300 border-t-4 border-transparent hover:border-[#E54715] group">
                <div className="text-[#491474] mb-4 group-hover:text-[#E54715] transition">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recently Posted Preview */}
      <div className="bg-white py-12 border-t">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-[#491474] mb-8">Recently Posted</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {JOBS_DATA.slice(0,3).map(job => (
              <div key={job.id} className="text-left bg-gray-50 p-6 rounded border border-gray-100 hover:shadow-lg transition cursor-pointer" onClick={() => {setPage('portal'); setSelectedJob(job)}}>
                <h3 className="font-bold text-gray-800 truncate">{job.title}</h3>
                <p className="text-sm text-[#E54715] mt-1">{job.campus}</p>
                <div className="mt-4 flex items-center text-xs text-gray-500">
                  <span>{job.type}</span>
                  <span className="mx-2">•</span>
                  <span>{job.posted}</span>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => setPage('portal')} className="text-[#491474] font-bold hover:text-[#E54715] flex items-center justify-center mx-auto">
            View All Vacancies <ArrowRight size={16} className="ml-2"/>
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;