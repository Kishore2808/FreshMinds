"use server";

import { revalidatePath } from "next/cache";

import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { FormState } from "@/lib/types";

function getText(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function getNumber(formData: FormData, key: string) {
  const value = Number(getText(formData, key));

  return Number.isFinite(value) ? value : 0;
}

function splitTags(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function errorState(message: string): FormState {
  return {
    status: "error",
    message,
  };
}

function successState(message: string): FormState {
  return {
    status: "success",
    message,
  };
}

function requireSupabase() {
  if (!isSupabaseConfigured) {
    return null;
  }

  return createSupabaseServerClient();
}

export async function joinWaitlistAction(_: FormState, formData: FormData): Promise<FormState> {
  const fullName = getText(formData, "fullName");
  const email = getText(formData, "email");
  const role = getText(formData, "role");
  const note = getText(formData, "note");

  if (!fullName || !email || !role) {
    return errorState("Name, email, and role are required.");
  }

  const supabase = requireSupabase();

  if (!supabase) {
    return errorState("Add your Supabase environment variables to capture waitlist signups.");
  }

  const { error } = await supabase.from("waitlist_signups").insert({
    full_name: fullName,
    email,
    role,
    note,
  });

  if (error) {
    return errorState("The waitlist signup could not be saved. Check your Supabase schema and policies.");
  }

  revalidatePath("/");

  return successState("You are on the list. Reach back out once you want admin moderation or auth added.");
}

export async function createJobPostAction(_: FormState, formData: FormData): Promise<FormState> {
  const recruiterName = getText(formData, "recruiterName");
  const companyName = getText(formData, "companyName");
  const title = getText(formData, "title");
  const category = getText(formData, "category");
  const type = getText(formData, "type");
  const mode = getText(formData, "mode");
  const location = getText(formData, "location");
  const summary = getText(formData, "summary");
  const budgetMin = getNumber(formData, "budgetMin");
  const budgetMax = getNumber(formData, "budgetMax");
  const expectedHours = getText(formData, "expectedHours");
  const requiredSkills = splitTags(getText(formData, "requiredSkills"));
  const contactEmail = getText(formData, "contactEmail");

  if (!recruiterName || !companyName || !title || !summary || !contactEmail) {
    return errorState("Recruiter name, company, title, summary, and contact email are required.");
  }

  const supabase = requireSupabase();

  if (!supabase) {
    return errorState("Add your Supabase environment variables to accept recruiter briefs.");
  }

  const { error } = await supabase.from("job_posts").insert({
    recruiter_name: recruiterName,
    company_name: companyName,
    title,
    category: category || "General",
    type: type || "Part-time project",
    mode: mode || "Remote",
    location: location || "Remote",
    summary,
    budget_min: budgetMin,
    budget_max: budgetMax,
    expected_hours: expectedHours || "Flexible",
    required_skills: requiredSkills,
    student_only: true,
    contact_email: contactEmail,
    approval_status: "pending",
  });

  if (error) {
    return errorState("The brief could not be posted. Check your Supabase schema and policies.");
  }

  revalidatePath("/hire");
  revalidatePath("/jobs");

  return successState("Brief received. It is marked pending so you can review quality before publishing.");
}

export async function createTeachingOfferAction(_: FormState, formData: FormData): Promise<FormState> {
  const studentName = getText(formData, "studentName");
  const collegeName = getText(formData, "collegeName");
  const title = getText(formData, "title");
  const topic = getText(formData, "topic");
  const format = getText(formData, "format");
  const priceInr = getNumber(formData, "priceInr");
  const sessionLength = getText(formData, "sessionLength");
  const summary = getText(formData, "summary");
  const skillTags = splitTags(getText(formData, "skillTags"));
  const contactEmail = getText(formData, "contactEmail");

  if (!studentName || !collegeName || !title || !summary || !contactEmail) {
    return errorState("Name, college, title, summary, and contact email are required.");
  }

  const supabase = requireSupabase();

  if (!supabase) {
    return errorState("Add your Supabase environment variables to collect teaching offers.");
  }

  const { error } = await supabase.from("teaching_offers").insert({
    student_name: studentName,
    college_name: collegeName,
    title,
    topic: topic || "General",
    format: format || "Group",
    price_inr: priceInr,
    session_length: sessionLength || "60 mins",
    summary,
    skill_tags: skillTags,
    contact_email: contactEmail,
    featured: false,
    approval_status: "pending",
  });

  if (error) {
    return errorState("The teaching offer could not be saved. Check your Supabase schema and policies.");
  }

  revalidatePath("/teach");

  return successState("Offer submitted. Keep moderation in place before opening this form publicly.");
}

export async function createStudentProfileAction(_: FormState, formData: FormData): Promise<FormState> {
  const fullName = getText(formData, "fullName");
  const collegeName = getText(formData, "collegeName");
  const graduationYear = getNumber(formData, "graduationYear");
  const city = getText(formData, "city");
  const headline = getText(formData, "headline");
  const bio = getText(formData, "bio");
  const skills = splitTags(getText(formData, "skills"));
  const teachingTopics = splitTags(getText(formData, "teachingTopics"));
  const hourlyRate = getNumber(formData, "hourlyRate");
  const availability = getText(formData, "availability");
  const portfolioUrl = getText(formData, "portfolioUrl");
  const linkedinUrl = getText(formData, "linkedinUrl");
  const contactEmail = getText(formData, "contactEmail");

  if (!fullName || !collegeName || !graduationYear || !headline || !bio || !contactEmail) {
    return errorState("Name, college, graduation year, headline, bio, and contact email are required.");
  }

  const supabase = requireSupabase();

  if (!supabase) {
    return errorState("Add your Supabase environment variables to collect student profiles.");
  }

  const { error } = await supabase.from("student_profiles").insert({
    full_name: fullName,
    college_name: collegeName,
    graduation_year: graduationYear,
    city,
    headline,
    bio,
    skills,
    teaching_topics: teachingTopics,
    hourly_rate: hourlyRate,
    availability: availability || "Flexible",
    portfolio_url: portfolioUrl,
    linkedin_url: linkedinUrl,
    contact_email: contactEmail,
    verified_student: false,
    approval_status: "pending",
  });

  if (error) {
    return errorState("The profile could not be saved. Check your Supabase schema and policies.");
  }

  revalidatePath("/talent");

  return successState("Profile submitted. Approve it after checking college details and portfolio links.");
}

export async function createApplicationAction(_: FormState, formData: FormData): Promise<FormState> {
  const jobPostId = getText(formData, "jobPostId");
  const studentName = getText(formData, "studentName");
  const collegeName = getText(formData, "collegeName");
  const email = getText(formData, "email");
  const phone = getText(formData, "phone");
  const pitch = getText(formData, "pitch");
  const portfolioUrl = getText(formData, "portfolioUrl");
  const availabilityHours = getNumber(formData, "availabilityHours");

  if (!jobPostId || !studentName || !collegeName || !email || !pitch) {
    return errorState("Job, name, college, email, and pitch are required.");
  }

  const supabase = requireSupabase();

  if (!supabase) {
    return errorState("Add your Supabase environment variables to receive applications.");
  }

  const { error } = await supabase.from("applications").insert({
    job_post_id: jobPostId,
    student_name: studentName,
    college_name: collegeName,
    email,
    phone,
    pitch,
    portfolio_url: portfolioUrl,
    availability_hours: availabilityHours,
  });

  if (error) {
    return errorState("The application could not be saved. Check your Supabase schema and policies.");
  }

  revalidatePath("/jobs");

  return successState("Application sent. Pair this with recruiter notifications once you move past MVP.");
}
