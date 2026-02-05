import React from 'react';
import { X } from 'lucide-react';
export interface Job {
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

interface JobModalProps {
  job: Job | null;
  onClose: () => void;
}

const JobModal: React.FC<JobModalProps> = ({ job, onClose }) => {
  if (!job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#491474] text-white p-6 flex justify-between items-start rounded-t-xl z-10">
          <div>
            <h3 className="text-2xl font-bold">{job.title}</h3>
            <p className="opacity-80 text-sm mt-1">{job.campus} | Req ID: {job.reqId}</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-gray-300 bg-white bg-opacity-20 rounded-full p-1">
            <X size={24} />
          </button>
        </div>
        
        <div className="p-8">
          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div className="bg-gray-50 p-3 rounded">
              <span className="block text-gray-500 text-xs uppercase">Department</span>
              <span className="font-semibold text-gray-800">{job.department}</span>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <span className="block text-gray-500 text-xs uppercase">Experience</span>
              <span className="font-semibold text-gray-800">{job.experience}</span>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-bold text-[#491474] text-lg mb-2">Job Description</h4>
            <p className="text-gray-700 leading-relaxed">{job.description}</p>
          </div>

          <div className="flex gap-4 border-t pt-6">
            <button className="flex-1 bg-[#E54715] text-white py-3 rounded-lg font-bold text-lg hover:bg-[#c43c12] transition shadow-lg">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobModal;