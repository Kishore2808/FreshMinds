"use client";

import { useActionState } from "react";

import { createApplicationAction } from "@/lib/actions";
import { initialFormState, type JobPost } from "@/lib/types";

import { SubmitButton } from "@/components/forms/submit-button";

export function JobApplicationForm({
  enabled,
  jobs,
}: {
  enabled: boolean;
  jobs: JobPost[];
}) {
  const [state, formAction] = useActionState(createApplicationAction, initialFormState);

  return (
    <form className="form-card sticky-form" action={formAction}>
      <div className="form-heading">
        <h3>Apply for a brief</h3>
        <p>Use this to capture student applications directly from the job board.</p>
      </div>
      <label className="field">
        <span>Choose a role</span>
        <select name="jobPostId" defaultValue={jobs[0]?.id ?? ""}>
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title} / {job.company_name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Name</span>
        <input name="studentName" placeholder="Harshit Rao" type="text" />
      </label>
      <label className="field">
        <span>College</span>
        <input name="collegeName" placeholder="SRM Institute of Science and Technology" type="text" />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Email</span>
          <input name="email" placeholder="name@college.edu" type="email" />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" placeholder="+91 98765 43210" type="tel" />
        </label>
      </div>
      <label className="field">
        <span>Pitch</span>
        <textarea
          name="pitch"
          placeholder="Explain why you are a fit, what you've done before, and what outcome you can own."
          rows={5}
        />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Portfolio URL</span>
          <input name="portfolioUrl" placeholder="https://portfolio.com" type="url" />
        </label>
        <label className="field">
          <span>Availability hours/week</span>
          <input min="0" name="availabilityHours" placeholder="10" type="number" />
        </label>
      </div>
      <SubmitButton disabled={!enabled || jobs.length === 0} label="Send application" pendingLabel="Sending..." />
      {!enabled ? <p className="hint">Connect Supabase to enable submissions.</p> : null}
      {state.message ? <p className={`form-message ${state.status}`}>{state.message}</p> : null}
    </form>
  );
}
