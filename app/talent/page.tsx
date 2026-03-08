import { DemoBanner } from "@/components/demo-banner";
import { StudentProfileForm } from "@/components/forms/student-profile-form";
import { SectionHeading } from "@/components/section-heading";
import { StudentCard } from "@/components/student-card";
import { getStudentProfiles } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";

export default async function TalentPage() {
  const students = await getStudentProfiles();

  return (
    <div className="shell page-stack">
      {!isSupabaseConfigured ? <DemoBanner /> : null}

      <section className="page-hero">
        <p className="eyebrow">Student talent pool</p>
        <h1>Browse people with skill, availability, and something to prove.</h1>
        <p className="page-lead">
          This page is the recruiter-facing trust layer. Instead of generic resumes, it shows focused
          student profiles with rates, skill tags, teaching topics, and links to proof.
        </p>
      </section>

      <section className="section split-layout">
        <div>
          <SectionHeading
            eyebrow="Profiles"
            title="A marketplace shaped around momentum, not tenure"
            description="Students can win when the product exposes what they can do right now, how much time they have, and what type of work they actually want."
          />
          <div className="listing-grid">
            {students.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        </div>
        <StudentProfileForm enabled={isSupabaseConfigured} />
      </section>
    </div>
  );
}

