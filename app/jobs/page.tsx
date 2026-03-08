import { DemoBanner } from "@/components/demo-banner";
import { JobApplicationForm } from "@/components/forms/job-application-form";
import { JobCard } from "@/components/job-card";
import { SectionHeading } from "@/components/section-heading";
import { getJobPosts } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";

export default async function JobsPage() {
  const jobs = await getJobPosts();

  return (
    <div className="shell page-stack">
      {!isSupabaseConfigured ? <DemoBanner /> : null}

      <section className="page-hero">
        <p className="eyebrow">Opportunity board</p>
        <h1>Part-time briefs built for students, not full-time freelancers.</h1>
        <p className="page-lead">
          Every brief here is framed for part-time capacity and skill-first evaluation. That is the core
          value proposition: students do not need years of freelance history to be considered.
        </p>
      </section>

      <section className="section split-layout">
        <div>
          <SectionHeading
            eyebrow="Live briefs"
            title="What recruiters are asking for"
            description="These cards show the target shape for marketplace supply: scoped, outcome-based work with realistic budgets and availability expectations."
          />
          <div className="listing-grid">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
        <JobApplicationForm enabled={isSupabaseConfigured} jobs={jobs} />
      </section>
    </div>
  );
}

