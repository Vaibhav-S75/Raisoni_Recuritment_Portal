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

export const LOCATIONS = ["All Campuses", "Nagpur Campus", "Pune Campus", "Amravati Campus", "Jalgaon Campus"];

export const JOBS_DATA: Job[] = [
  {
    id: 1,
    title: "Assistant Professor - Computer Science",
    campus: "Nagpur Campus",
    type: "Academic",
    department: "Engineering",
    posted: "2 days ago",
    experience: "0-2 Years",
    description: "Seeking a dedicated Assistant Professor with a specialization in AI/ML. Ph.D. is mandatory as per UGC norms.",
    reqId: "ACA-NGP-2025-01"
  },
  {
    id: 2,
    title: "Associate Professor - Mechanical Engg",
    campus: "Pune Campus",
    type: "Academic",
    department: "Engineering",
    posted: "5 days ago",
    experience: "5-8 Years",
    description: "Experienced academician required for Mechanical Engineering department. Strong publication record in Scopus indexed journals required.",
    reqId: "ACA-PUN-2025-04"
  },
  {
    id: 3,
    title: "Registrar",
    campus: "Amravati Campus",
    type: "Administrative",
    department: "Administration",
    posted: "1 week ago",
    experience: "10+ Years",
    description: "Leadership role overseeing administrative operations, student records, and compliance.",
    reqId: "ADM-AMR-2025-12"
  },
  {
    id: 4,
    title: "Research Fellow (Data Science)",
    campus: "Nagpur Campus",
    type: "Research",
    department: "Research & Development",
    posted: "Just now",
    experience: "0-2 Years",
    description: "Junior Research Fellow needed for a DST funded project on Big Data Analytics.",
    reqId: "RES-NGP-2025-03"
  },
  {
    id: 5,
    title: "Admission Counselor",
    campus: "Pune Campus",
    type: "Administrative",
    department: "Marketing & Admissions",
    posted: "3 days ago",
    experience: "1-3 Years",
    description: "Energetic professional needed to guide prospective students and manage admission queries.",
    reqId: "ADM-PUN-2025-08"
  },
  {
    id: 6,
    title: "Lab Technician - Physics",
    campus: "Jalgaon Campus",
    type: "Technical",
    department: "Science",
    posted: "1 week ago",
    experience: "2-4 Years",
    description: "Manage physics laboratory equipment and assist students during practical sessions.",
    reqId: "TEC-JAL-2025-02"
  }
];