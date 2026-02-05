import axios from 'axios';
// We import the 'Job' type from your App.tsx or a dedicated types file
import { Job } from '../App'; 

// 1. UPDATE THE URL (Critical!)
const API_URL = 'http://localhost:5000/api/v1/jobs';

export const jobService = {
  // Get all jobs
  getAll: async () => {
    const response = await axios.get(API_URL);
    return response.data.data; 
  },

  // Add a new job
  create: async (jobData: any) => {
    const response = await axios.post(API_URL, jobData);
    return response.data;
  }
};