import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import JobModal from './components/JobModal';
import Home from './pages/Home';
import JobPortal from './pages/JobPortal';
import AdminDashboard from './pages/AdminDashboard'; // Import the new Admin Page
import { JOBS_DATA } from './data'; // Keep for fallback, but we will try to fetch real data
import axios from 'axios';
import Login from './pages/Login';

// Define the Job Interface (Matching your MongoDB Schema)
export interface Job {
  _id?: string; // MongoDB ID
  id?: number;  // Fallback for static data
  title: string;
  campus?: string;
  type?: string;
  department: string;
  posted?: string;
  experience?: string;
  description: string;
  reqId?: string;
  category?: string; // Added for your new requirement
  deadline?: string; // Added for your new requirement
}

const App: React.FC = () => {
  // Added 'admin' to the allowed pages
  // Check if the URL is '/admin' when the app loads
const [page, setPage] = useState<string>(
  window.location.pathname === '/admin' ? 'admin' : 'home'
);// 'home' | 'portal' | 'admin'
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  
  // State for Real Data from Database
  const [dbJobs, setDbJobs] = useState<Job[]>([]);

  // FETCH REAL DATA FROM BACKEND
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // Try connecting to your local Node.js server
        const res = await axios.get('http://localhost:5000/api/v1/jobs');
        if (res.data.success) {
          console.log("Connected to Real Database:", res.data.data);
          setDbJobs(res.data.data);
        }
      } catch (error) {
        console.log("Running in Offline/Demo Mode (Backend not connected)");
        // Fallback to static data if backend is off
      }
    };

    fetchJobs();
  }, []);

  // Use DB data if available, otherwise use static JOBS_DATA
  const currentJobs = dbJobs.length > 0 ? dbJobs : JOBS_DATA;

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navbar needs to know how to navigate, passing setPage */}
      <Navbar setPage={setPage} />
      
      {/* 1. HOME PAGE */}
      {page === 'home' && (
        <div className="animate-fade-in">
          <Home setPage={setPage} setSelectedJob={setSelectedJob} />
        </div>
      )}

      {/* 2. CAREER PORTAL (Public View) */}
      {page === 'portal' && (
        <div className="animate-fade-in">
          {/* We pass the combined data (Real or Static) */}
          <JobPortal jobs={currentJobs} onApply={setSelectedJob} />
        </div>
      )}

      {/* 3. ADMIN PANEL (Protected View) */}
      {page === 'admin' && (
        <div className="animate-fade-in">
          <AdminDashboard />
        </div>
      )}
      {/* 4. LOGIN / REGISTER PAGE */}
      {page === 'login' && (
        <div className="animate-fade-in">
          <Login setPage={setPage} />
        </div>
      )}

      <Footer />

      {/* Modal for Job Details */}
      <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </div>
  );
};

export default App;