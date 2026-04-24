import { config } from "@/lib/wedding-config";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-8 py-20 text-center bg-white">
      <div className="section-divider absolute top-0" style={{ height: "80px", top: "40px" }} />

      <div className="flex flex-col items-center gap-6">
        <p
          className="text-xs tracking-widest"
          style={{ letterSpacing: "0.3em", color: "var(--text-secondary)" }}
        >
          WEDDING INVITATION
        </p>

        <div className="flex flex-col items-center gap-3 mt-2">
          <h1 className="text-4xl font-light tracking-wider" style={{ color: "var(--text-primary)" }}>
            {config.groom.name}
          </h1>
          <span className="text-lg" style={{ color: "var(--accent)" }}>✦</span>
          <h1 className="text-4xl font-light tracking-wider" style={{ color: "var(--text-primary)" }}>
            {config.bride.name}
          </h1>
        </div>

        <div className="section-divider my-2" style={{ height: "32px" }} />

        <div className="flex flex-col items-center gap-2">
          <p className="text-sm font-light tracking-widest" style={{ color: "var(--text-secondary)" }}>
            {config.date.korean}
          </p>
          <p className="text-sm font-light" style={{ color: "var(--text-secondary)" }}>
            {config.date.time}
          </p>
          <p className="text-xs mt-1" style={{ color: "var(--accent)", letterSpacing: "0.1em" }}>
            {config.date.english}
          </p>
        </div>

        <div className="flex flex-col items-center gap-1 mt-3 pb-1 border-b" style={{ borderColor: "var(--border)" }}>
          <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
            {config.venue.name}
          </p>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            {config.venue.hall}
          </p>
        </div>
      </div>

      <div className="section-divider absolute bottom-0" style={{ height: "80px", bottom: "40px" }} />
    </section>
  );
}
