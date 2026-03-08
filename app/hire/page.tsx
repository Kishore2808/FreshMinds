import { DemoBanner } from "@/components/demo-banner";
import { RecruiterJobForm } from "@/components/forms/recruiter-job-form";
import { SectionHeading } from "@/components/section-heading";
import { getStudentProfiles } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";

export default async function HirePage() {
  const students = await getStudentProfiles(3);

  return (
    <div className="shell page-stack">
      {!isSupabaseConfigured ? <DemoBanner /> : null}

      <section className="page-hero">
        <p className="eyebrow">For recruiters</p>
        <h1>Get capable students for scoped work at costs early-stage teams can handle.</h1>
        <p className="page-lead">
          This product works because it is a win-win: recruiters get cost-efficient execution and
          students get money, proof, and momentum. The job form below is the first operational loop.
        </p>
      </section>

      <section className="section feature-grid">
        <article className="feature-card">
          <h3>Fresh thinking</h3>
          <p>Students often understand current tools, creator platforms, and campus behavior better than older freelancers.</p>
        </article>
        <article className="feature-card">
          <h3>Cost-fit delivery</h3>
          <p>Lightweight briefs can be solved without paying senior freelance rates when the work is clearly scoped.</p>
        </article>
        <article className="feature-card">
          <h3>Talent pipeline</h3>
          <p>Good student freelancers can later become interns or full-time hires, so each brief doubles as pipeline building.</p>
        </article>
      </section>

      <section className="section split-layout">
        <RecruiterJobForm enabled={isSupabaseConfigured} />
        <div>
          <SectionHeading
            eyebrow="What recruiters should see"
            title="The talent surface should feel specific, not noisy"
            description="These are the kinds of student profiles a recruiter can review after posting a brief. The value is speed, clarity, and visible skill evidence."
          />
          <div className="compact-list">
            {students.map((student) => (
              <article key={student.id} className="compact-card">
                <p className="meta-line">
                  {student.full_name} / {student.college_name}
                </p>
                <h3>{student.headline}</h3>
                <p>{student.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

