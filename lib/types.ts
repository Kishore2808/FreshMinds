export type ApprovalStatus = "approved" | "pending" | "rejected";

export interface FormState {
  status: "idle" | "success" | "error";
  message: string;
}

export const initialFormState: FormState = {
  status: "idle",
  message: "",
};

export interface JobPost {
  id: string;
  recruiter_name: string;
  company_name: string;
  title: string;
  category: string;
  type: string;
  mode: string;
  location: string;
  summary: string;
  budget_min: number;
  budget_max: number;
  expected_hours: string;
  required_skills: string[];
  student_only: boolean;
  contact_email: string;
  approval_status: ApprovalStatus;
  created_at: string;
}

export interface TeachingOffer {
  id: string;
  student_name: string;
  college_name: string;
  title: string;
  topic: string;
  format: string;
  price_inr: number;
  session_length: string;
  summary: string;
  skill_tags: string[];
  contact_email: string;
  featured: boolean;
  approval_status: ApprovalStatus;
  created_at: string;
}

export interface StudentProfile {
  id: string;
  full_name: string;
  college_name: string;
  graduation_year: number;
  city: string;
  headline: string;
  bio: string;
  skills: string[];
  teaching_topics: string[];
  hourly_rate: number;
  availability: string;
  portfolio_url: string;
  linkedin_url: string;
  contact_email: string;
  verified_student: boolean;
  approval_status: ApprovalStatus;
  created_at: string;
}

export interface PlatformMetrics {
  live_jobs: number;
  peer_teachers: number;
  campuses: number;
  active_students: number;
}

