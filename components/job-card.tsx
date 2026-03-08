import type { JobPost } from "@/lib/types";

function formatBudget(min: number, max: number) {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return `${formatter.format(min)} - ${formatter.format(max)}`;
}

export function JobCard({ job }: { job: JobPost }) {
  return (
    <article className="listing-card">
      <div className="listing-header">
        <div>
          <p className="meta-line">
            {job.company_name} / {job.location}
          </p>
          <h3>{job.title}</h3>
        </div>
        <span className="pill">{job.mode}</span>
      </div>
      <p className="listing-summary">{job.summary}</p>
      <div className="tag-row">
        <span className="tag strong">{formatBudget(job.budget_min, job.budget_max)}</span>
        <span className="tag">{job.expected_hours}</span>
        <span className="tag">{job.type}</span>
      </div>
      <div className="tag-row">
        {job.required_skills.map((skill) => (
          <span key={skill} className="tag">
            {skill}
          </span>
        ))}
      </div>
      <p className="card-foot">
        Brief owner: {job.recruiter_name} / Contact: {job.contact_email}
      </p>
    </article>
  );
}

