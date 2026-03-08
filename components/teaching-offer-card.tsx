import type { TeachingOffer } from "@/lib/types";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function TeachingOfferCard({ offer }: { offer: TeachingOffer }) {
  return (
    <article className="listing-card">
      <div className="listing-header">
        <div>
          <p className="meta-line">
            {offer.student_name} / {offer.college_name}
          </p>
          <h3>{offer.title}</h3>
        </div>
        <span className="pill">{offer.format}</span>
      </div>
      <p className="listing-summary">{offer.summary}</p>
      <div className="tag-row">
        <span className="tag strong">{formatPrice(offer.price_inr)}</span>
        <span className="tag">{offer.session_length}</span>
        <span className="tag">{offer.topic}</span>
      </div>
      <div className="tag-row">
        {offer.skill_tags.map((skill) => (
          <span key={skill} className="tag">
            {skill}
          </span>
        ))}
      </div>
      <p className="card-foot">Contact: {offer.contact_email}</p>
    </article>
  );
}

