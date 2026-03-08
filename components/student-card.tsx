import type { StudentProfile } from "@/lib/types";

function formatRate(rate: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(rate);
}

export function StudentCard({ student }: { student: StudentProfile }) {
  return (
    <article className="listing-card">
      <div className="listing-header">
        <div>
          <p className="meta-line">
            {student.college_name} / Class of {student.graduation_year}
          </p>
          <h3>{student.full_name}</h3>
        </div>
        <span className={`pill ${student.verified_student ? "pill-verified" : ""}`}>
          {student.verified_student ? "Verified student" : "Pending verification"}
        </span>
      </div>
      <p className="listing-summary">{student.headline}</p>
      <p className="student-bio">{student.bio}</p>
      <div className="tag-row">
        <span className="tag strong">{formatRate(student.hourly_rate)}/hr</span>
        <span className="tag">{student.availability}</span>
        <span className="tag">{student.city}</span>
      </div>
      <div className="tag-row">
        {student.skills.map((skill) => (
          <span key={skill} className="tag">
            {skill}
          </span>
        ))}
      </div>
      <p className="card-foot">Portfolio: {student.portfolio_url}</p>
    </article>
  );
}

