export function DemoBanner() {
  return (
    <div className="demo-banner">
      Supabase is not connected yet. The app is using demo listings, and submission forms will stay
      disabled until you add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
      <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>.
    </div>
  );
}

