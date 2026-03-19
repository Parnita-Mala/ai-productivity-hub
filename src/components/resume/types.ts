export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    website: string;
  };
  education: { school: string; degree: string; dates: string }[];
  experience: { company: string; role: string; dates: string; description: string }[];
  skills: { name: string; level: string }[];
  projects: { name: string; tech: string; description: string }[];
}
