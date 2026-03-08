"use client";

import { useActionState } from "react";

import { createTeachingOfferAction } from "@/lib/actions";
import { initialFormState } from "@/lib/types";

import { SubmitButton } from "@/components/forms/submit-button";

export function TeachingOfferForm({ enabled }: { enabled: boolean }) {
  const [state, formAction] = useActionState(createTeachingOfferAction, initialFormState);

  return (
    <form className="form-card" action={formAction}>
      <div className="form-heading">
        <h3>List a teaching offer</h3>
        <p>Use this for peer-led workshops, 1:1 coaching, and short cohorts that students can run well.</p>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input name="studentName" placeholder="Aanya Shah" type="text" />
        </label>
        <label className="field">
          <span>College</span>
          <input name="collegeName" placeholder="BITS Goa" type="text" />
        </label>
      </div>
      <label className="field">
        <span>Offer title</span>
        <input name="title" placeholder="Figma fundamentals for first client projects" type="text" />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Topic</span>
          <input name="topic" placeholder="Product Design" type="text" />
        </label>
        <label className="field">
          <span>Format</span>
          <select name="format" defaultValue="Group">
            <option value="Group">Group</option>
            <option value="1:1">1:1</option>
            <option value="Cohort">Cohort</option>
          </select>
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Price (INR)</span>
          <input min="0" name="priceInr" placeholder="599" type="number" />
        </label>
        <label className="field">
          <span>Session length</span>
          <input name="sessionLength" placeholder="90 mins" type="text" />
        </label>
      </div>
      <label className="field">
        <span>Summary</span>
        <textarea
          name="summary"
          placeholder="Explain who this is for, what they will learn, and why you are suited to teach it."
          rows={5}
        />
      </label>
      <label className="field">
        <span>Skill tags</span>
        <input name="skillTags" placeholder="Figma, UI critique, Portfolio review" type="text" />
      </label>
      <label className="field">
        <span>Contact email</span>
        <input name="contactEmail" placeholder="you@example.com" type="email" />
      </label>
      <SubmitButton disabled={!enabled} label="Submit teaching offer" pendingLabel="Saving..." />
      {!enabled ? <p className="hint">Connect Supabase to enable submissions.</p> : null}
      {state.message ? <p className={`form-message ${state.status}`}>{state.message}</p> : null}
    </form>
  );
}

