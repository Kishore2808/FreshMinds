import Link from "next/link";

import { DemoBanner } from "@/components/demo-banner";
import { WaitlistForm } from "@/components/forms/waitlist-form";
import { JobCard } from "@/components/job-card";
import { SectionHeading } from "@/components/section-heading";
import { StudentCard } from "@/components/student-card";
import { TeachingOfferCard } from "@/components/teaching-offer-card";
import { getJobPosts, getPlatformMetrics, getStudentProfiles, getTeachingOffers } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";

export default async function HomePage() {
  const [jobs, offers, students, metrics] = await Promise.all([
    getJobPosts(3),
    getTeachingOffers(3),
    getStudentProfiles(3),
    getPlatformMetrics(),
  ]);

  return (
    <>
      <div className="shell page-stack">
        {!isSupabaseConfigured ? <DemoBanner /> : null}

        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">India-first opportunity layer for students</p>
            <h1>Fresh minds, paid work, and zero bias against students with no prior freelance history.</h1>
            <p className="hero-text">
              FreshMinds is a students-only marketplace where recruiters get cost-effective execution and
              students get their first real income, portfolio proof, and client experience. The same
              platform also lets skilled students teach peers and monetize what they already know.
            </p>
            <div className="action-row">
              <Link className="button" href="/jobs">
                Explore briefs
              </Link>
              <Link className="button secondary" href="/hire">
                Hire students
              </Link>
            </div>
            <p className="support-copy">
              Designed for part-time capacity, fast proof of skill, and recruiter trust without demanding
              a full-time work history.
            </p>
          </div>

          <div className="hero-panel">
            <p className="eyebrow">What this unlocks</p>
            <div className="hero-proof">
              <h3>Students earn in two clear ways</h3>
              <ul className="plain-list">
                <li>Take student-friendly briefs from startups, founders, and local businesses.</li>
                <li>Turn strong skills into paid peer-led teaching offers and mini-cohorts.</li>
                <li>Build public proof of work before graduation instead of waiting for placements.</li>
              </ul>
            </div>
            <div className="hero-mini-grid">
              <article className="mini-card">
                <span>Recruiter win</span>
                <strong>Lower cost, fast execution, fresh ideas</strong>
              </article>
              <article className="mini-card">
                <span>Student win</span>
                <strong>Experience, income, and social proof</strong>
              </article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="metrics-grid">
            <article className="metric-card">
              <span>Live briefs</span>
              <strong>{metrics.live_jobs}</strong>
            </article>
            <article className="metric-card">
              <span>Peer teachers</span>
              <strong>{metrics.peer_teachers}</strong>
            </article>
            <article className="metric-card">
              <span>Campuses represented</span>
              <strong>{metrics.campuses}</strong>
            </article>
            <article className="metric-card">
              <span>Student profiles</span>
              <strong>{metrics.active_students}</strong>
            </article>
          </div>
        </section>

        <section className="section split-layout">
          <div>
            <SectionHeading
              eyebrow="Problem"
              title="Where the current market breaks for students"
              description="Most freelance marketplaces optimize for past client history. Students without paid work proof get filtered out before their skill or motivation is even considered."
            />
            <div className="feature-grid">
              <article className="feature-card">
                <h3>No experience loop</h3>
                <p>
                  Students need paid work to build proof, but cannot get paid work because they do not
                  yet have proof.
                </p>
              </article>
              <article className="feature-card">
                <h3>Recruiters default to older freelancers</h3>
                <p>
                  Employers optimize for familiarity, even when the task is lightweight and a capable
                  student could ship it well at lower cost.
                </p>
              </article>
              <article className="feature-card">
                <h3>Teaching skill stays unpaid</h3>
                <p>
                  Skilled students already help friends learn tools and subjects informally. This product
                  turns that into structured paid teaching.
                </p>
              </article>
            </div>
          </div>
          <WaitlistForm enabled={isSupabaseConfigured} />
        </section>

        <section className="section">
          <SectionHeading
            eyebrow="Earn Paths"
            title="Two earning loops in one product"
            description="The first loop helps students get paid for execution. The second helps them get paid for teaching. Both create proof, confidence, and income."
          />
          <div className="feature-grid">
            <article className="feature-card accent-card">
              <h3>Freelance briefs</h3>
              <p>
                Recruiters post narrowly scoped work that fits student schedules: content, design,
                research, no-code, spreadsheets, outreach, tutoring assistance, and other project sprints.
              </p>
              <Link href="/jobs">See live briefs</Link>
            </article>
            <article className="feature-card accent-card">
              <h3>Peer teaching offers</h3>
              <p>
                Students publish workshops and 1:1 sessions for tools they know well, turning hard-won
                skill into paid teaching without needing a formal teaching credential.
              </p>
              <Link href="/teach">See student-led classes</Link>
            </article>
          </div>
        </section>

        <section className="section">
          <SectionHeading
            eyebrow="Featured briefs"
            title="Student-friendly work that fits around classes"
            description="These are examples of the kind of briefs this marketplace is built for: outcome-based, part-time, and open to students with sharp skills rather than years of employment."
          />
          <div className="listing-grid">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeading
            eyebrow="Teach"
            title="Students can also earn by teaching what they know"
            description="The strongest students do not just execute work. They can also teach design, coding, communication, analytics, or domain-specific tools to peers who want to level up."
          />
          <div className="listing-grid">
            {offers.map((offer) => (
              <TeachingOfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeading
            eyebrow="Talent"
            title="Fresh talent, not generic resumes"
            description="Recruiters get access to a curated feed of students with clear availability, skill tags, rates, and public proof links."
          />
          <div className="listing-grid">
            {students.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeading
            eyebrow="How it works"
            title="A tighter path from ambition to paid proof"
            description="This is the operating loop the product needs to make obvious from day one."
          />
          <div className="process-grid">
            <article className="process-card">
              <span>01</span>
              <h3>Recruiters post scoped work</h3>
              <p>They describe deliverables, budget, hours, and required skills instead of demanding prior agency history.</p>
            </article>
            <article className="process-card">
              <span>02</span>
              <h3>Students pitch with skill evidence</h3>
              <p>They apply using short proof links, availability, and a tight pitch focused on output.</p>
            </article>
            <article className="process-card">
              <span>03</span>
              <h3>Students also teach</h3>
              <p>Students who are already good at a skill can launch micro-classes and paid one-to-one sessions.</p>
            </article>
            <article className="process-card">
              <span>04</span>
              <h3>Each gig creates more proof</h3>
              <p>Every finished project or workshop becomes leverage for the next opportunity, fixing the no-experience trap.</p>
            </article>
          </div>
        </section>

        <section className="section">
          <div className="cta-panel">
            <div>
              <p className="eyebrow">Launch direction</p>
              <h2>Start with a curated MVP, then add moderation and auth once demand is real.</h2>
            </div>
            <div className="action-row">
              <Link className="button" href="/hire">
                Post the first brief
              </Link>
              <Link className="button secondary" href="/talent">
                View student profiles
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

