"use client";

import { useActionState } from "react";

import { createStudentProfileAction } from "@/lib/actions";
import { initialFormState } from "@/lib/types";

import { SubmitButton } from "@/components/forms/submit-button";

export function StudentProfileForm({ enabled }: { enabled: boolean }) {
  const [state, formAction] = useActionState(createStudentProfileAction, initialFormState);

  return (
    <form className="form-card" action={formAction}>
      <div className="form-heading">
        <h3>Join the talent pool</h3>
        <p>Students can use one profile to win work and also surface what they can teach.</p>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input name="fullName" placeholder="Rhea Banerjee" type="text" />
        </label>
        <label className="field">
          <span>College</span>
          <input name="collegeName" placeholder="St. Xavier's College" type="text" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Graduation year</span>
          <input name="graduationYear" placeholder="2027" type="number" />
        </label>
        <label className="field">
          <span>City</span>
          <input name="city" placeholder="Kolkata" type="text" />
        </label>
      </div>
      <label className="field">
        <span>Headline</span>
        <input name="headline" placeholder="Research support for founders and product teams" type="text" />
      </label>
      <label className="field">
        <span>Bio</span>
        <textarea
          name="bio"
          placeholder="Describe the type of work you can do, what tools you know, and what you have already built."
          rows={5}
        />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Skills</span>
          <input name="skills" placeholder="Research, Slides, Google Docs" type="text" />
        </label>
        <label className="field">
          <span>Teaching topics</span>
          <input name="teachingTopics" placeholder="Research basics, Writing clearly" type="text" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Hourly rate (INR)</span>
          <input min="0" name="hourlyRate" placeholder="450" type="number" />
        </label>
        <label className="field">
          <span>Availability</span>
          <input name="availability" placeholder="10 hrs/week" type="text" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Portfolio URL</span>
          <input name="portfolioUrl" placeholder="https://portfolio.com" type="url" />
        </label>
        <label className="field">
          <span>LinkedIn URL</span>
          <input name="linkedinUrl" placeholder="https://linkedin.com/in/name" type="url" />
        </label>
      </div>
      <label className="field">
        <span>Contact email</span>
        <input name="contactEmail" placeholder="you@example.com" type="email" />
      </label>
      <SubmitButton disabled={!enabled} label="Submit profile" pendingLabel="Saving..." />
      {!enabled ? <p className="hint">Connect Supabase to enable submissions.</p> : null}
      {state.message ? <p className={`form-message ${state.status}`}>{state.message}</p> : null}
    </form>
  );
}

