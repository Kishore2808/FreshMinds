import { demoJobPosts, demoMetrics, demoStudentProfiles, demoTeachingOffers } from "@/lib/demo-data";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { JobPost, PlatformMetrics, StudentProfile, TeachingOffer } from "@/lib/types";

function withLimit<T>(items: T[], limit?: number) {
  return typeof limit === "number" ? items.slice(0, limit) : items;
}

export async function getJobPosts(limit?: number): Promise<JobPost[]> {
  if (!isSupabaseConfigured) {
    return withLimit(demoJobPosts, limit);
  }

  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return withLimit(demoJobPosts, limit);
  }

  let query = supabase
    .from("job_posts")
    .select("*")
    .eq("approval_status", "approved")
    .order("created_at", { ascending: false });

  if (limit) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error || !data) {
    return withLimit(demoJobPosts, limit);
  }

  return data as JobPost[];
}

export async function getTeachingOffers(limit?: number): Promise<TeachingOffer[]> {
  if (!isSupabaseConfigured) {
    return withLimit(demoTeachingOffers, limit);
  }

  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return withLimit(demoTeachingOffers, limit);
  }

  let query = supabase
    .from("teaching_offers")
    .select("*")
    .eq("approval_status", "approved")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (limit) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error || !data) {
    return withLimit(demoTeachingOffers, limit);
  }

  return data as TeachingOffer[];
}

export async function getStudentProfiles(limit?: number): Promise<StudentProfile[]> {
  if (!isSupabaseConfigured) {
    return withLimit(demoStudentProfiles, limit);
  }

  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return withLimit(demoStudentProfiles, limit);
  }

  let query = supabase
    .from("student_profiles")
    .select("*")
    .eq("approval_status", "approved")
    .order("verified_student", { ascending: false })
    .order("created_at", { ascending: false });

  if (limit) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error || !data) {
    return withLimit(demoStudentProfiles, limit);
  }

  return data as StudentProfile[];
}

export async function getPlatformMetrics(): Promise<PlatformMetrics> {
  if (!isSupabaseConfigured) {
    return demoMetrics;
  }

  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return demoMetrics;
  }

  const [{ count: jobs }, { count: teachers }, { data: students }] = await Promise.all([
    supabase
      .from("job_posts")
      .select("*", { count: "exact", head: true })
      .eq("approval_status", "approved"),
    supabase
      .from("teaching_offers")
      .select("*", { count: "exact", head: true })
      .eq("approval_status", "approved"),
    supabase
      .from("student_profiles")
      .select("college_name")
      .eq("approval_status", "approved"),
  ]);

  const campusCount = new Set((students ?? []).map((student) => student.college_name).filter(Boolean))
    .size;

  return {
    live_jobs: jobs ?? demoMetrics.live_jobs,
    peer_teachers: teachers ?? demoMetrics.peer_teachers,
    campuses: campusCount || demoMetrics.campuses,
    active_students: students?.length ?? demoMetrics.active_students,
  };
}

