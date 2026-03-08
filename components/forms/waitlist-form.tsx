"use client";

import { useActionState } from "react";

import { joinWaitlistAction } from "@/lib/actions";
import { initialFormState } from "@/lib/types";

import { SubmitButton } from "@/components/forms/submit-button";

export function WaitlistForm({ enabled }: { enabled: boolean }) {
  const [state, formAction] = useActionState(joinWaitlistAction, initialFormState);

  return (
    <form className="form-card" action={formAction}>
      <div className="form-heading">
        <h3>Join the first wave</h3>
        <p>Use this to collect early student and recruiter demand before you add moderation tooling.</p>
      </div>
      <label className="field">
        <span>Name</span>
        <input name="fullName" placeholder="Kishore Kumar" type="text" />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" placeholder="name@college.edu" type="email" />
      </label>
      <label className="field">
        <span>I am a...</span>
        <select name="role" defaultValue="student">
          <option value="student">Student</option>
          <option value="recruiter">Recruiter</option>
          <option value="teacher">Student teacher</option>
        </select>
      </label>
      <label className="field">
        <span>What would make this useful?</span>
        <textarea name="note" placeholder="Tell us the first problem this should solve for you." rows={4} />
      </label>
      <SubmitButton disabled={!enabled} label="Join waitlist" pendingLabel="Saving..." />
      {!enabled ? <p className="hint">Connect Supabase to enable submissions.</p> : null}
      {state.message ? <p className={`form-message ${state.status}`}>{state.message}</p> : null}
    </form>
  );
}

