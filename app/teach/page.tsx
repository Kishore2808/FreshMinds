import { DemoBanner } from "@/components/demo-banner";
import { TeachingOfferForm } from "@/components/forms/teaching-offer-form";
import { SectionHeading } from "@/components/section-heading";
import { TeachingOfferCard } from "@/components/teaching-offer-card";
import { getTeachingOffers } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";

export default async function TeachPage() {
  const offers = await getTeachingOffers();

  return (
    <div className="shell page-stack">
      {!isSupabaseConfigured ? <DemoBanner /> : null}

      <section className="page-hero">
        <p className="eyebrow">Peer teaching marketplace</p>
        <h1>Students can monetize skill depth, not just execution capacity.</h1>
        <p className="page-lead">
          The same platform that helps students win work can also help them teach design, coding,
          communication, analytics, and tools to their peers.
        </p>
      </section>

      <section className="section split-layout">
        <div>
          <SectionHeading
            eyebrow="Live offers"
            title="Peer-led sessions that feel current and practical"
            description="Student teachers often know exactly where beginners get stuck because they solved the same problem recently. That closeness is a product advantage."
          />
          <div className="listing-grid">
            {offers.map((offer) => (
              <TeachingOfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </div>
        <TeachingOfferForm enabled={isSupabaseConfigured} />
      </section>
    </div>
  );
}

