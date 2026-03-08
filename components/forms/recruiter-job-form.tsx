"use client";

import { useActionState } from "react";

import { createJobPostAction } from "@/lib/actions";
import { initialFormState } from "@/lib/types";

import { SubmitButton } from "@/components/forms/submit-button";

export function RecruiterJobForm({ enabled }: { enabled: boolean }) {
  const [state, formAction] = useActionState(createJobPostAction, initialFormState);

  return (
    <form className="form-card" action={formAction}>
      <div className="form-heading">
        <h3>Post a student-friendly brief</h3>
        <p>Keep it scoped, outcome-based, and realistic for part-time student availability.</p>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Recruiter name</span>
          <input name="recruiterName" placeholder="Ritika Jain" type="text" />
        </label>
        <label className="field">
          <span>Company</span>
          <input name="companyName" placeholder="Aster Labs" type="text" />
        </label>
      </div>
      <label className="field">
        <span>Role title</span>
        <input name="title" placeholder="Short-form video editor for a product launch" type="text" />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Category</span>
          <input name="category" placeholder="Content" type="text" />
        </label>
        <label className="field">
          <span>Type</span>
          <select name="type" defaultValue="Part-time project">
            <option value="Part-time project">Part-time project</option>
            <option value="Paid task">Paid task</option>
            <option value="Internship sprint">Internship sprint</option>
          </select>
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Mode</span>
          <select name="mode" defaultValue="Remote">
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </label>
        <label className="field">
          <span>Location</span>
          <input name="location" placeholder="Bengaluru or Remote" type="text" />
        </label>
      </div>
      <label className="field">
        <span>Brief summary</span>
        <textarea
          name="summary"
          placeholder="Describe deliverables, timeline, and what success looks like."
          rows={5}
        />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Budget min (INR)</span>
          <input min="0" name="budgetMin" placeholder="8000" type="number" />
        </label>
        <label className="field">
          <span>Budget max (INR)</span>
          <input min="0" name="budgetMax" placeholder="15000" type="number" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Expected hours</span>
          <input name="expectedHours" placeholder="8 hrs/week for 3 weeks" type="text" />
        </label>
        <label className="field">
          <span>Required skills</span>
          <input name="requiredSkills" placeholder="Figma, Mobile UI, Design systems" type="text" />
        </label>
      </div>
      <label className="field">
        <span>Contact email</span>
        <input name="contactEmail" placeholder="briefs@company.com" type="email" />
      </label>
      <SubmitButton disabled={!enabled} label="Submit brief" pendingLabel="Posting..." />
      {!enabled ? <p className="hint">Connect Supabase to enable submissions.</p> : null}
      {state.message ? <p className={`form-message ${state.status}`}>{state.message}</p> : null}
    </form>
  );
}

