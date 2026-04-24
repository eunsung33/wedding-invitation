import { config } from "@/lib/wedding-config";

export default function GreetingSection() {
  return (
    <section
      className="px-8 py-16 text-center"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <p
        className="text-xs tracking-widest mb-10"
        style={{ letterSpacing: "0.3em", color: "var(--text-secondary)" }}
      >
        INVITATION
      </p>

      <div className="space-y-5 mb-12">
        {config.greeting.split("\n\n").map((paragraph, i) => (
          <div key={i}>
            {paragraph.split("\n").map((line, j) => (
              <p
                key={j}
                className="text-sm leading-loose font-light"
                style={{ color: "var(--text-secondary)" }}
              >
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      <div className="section-divider mb-10" />

      {/* 부모님 소개 */}
      <div className="flex justify-center gap-8 text-sm">
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs tracking-widest" style={{ color: "var(--accent)", letterSpacing: "0.2em" }}>
            신 랑
          </p>
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {config.groom.father} · {config.groom.mother}의 아들
          </p>
          <p className="text-base font-medium" style={{ color: "var(--text-primary)" }}>
            {config.groom.name}
          </p>
        </div>

        <div style={{ width: "1px", backgroundColor: "var(--border)" }} />

        <div className="flex flex-col items-center gap-2">
          <p className="text-xs tracking-widest" style={{ color: "var(--accent)", letterSpacing: "0.2em" }}>
            신 부
          </p>
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {config.bride.father} · {config.bride.mother}의 딸
          </p>
          <p className="text-base font-medium" style={{ color: "var(--text-primary)" }}>
            {config.bride.name}
          </p>
        </div>
      </div>
    </section>
  );
}
