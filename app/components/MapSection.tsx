import { config } from "@/lib/wedding-config";

export default function MapSection() {
  const kakaoUrl = `https://map.kakao.com/?q=${encodeURIComponent(config.venue.mapQuery)}`;
  const naverUrl = `https://map.naver.com/v5/search/${encodeURIComponent(config.venue.mapQuery)}`;
  const googleEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(config.venue.address + " " + config.venue.name)}&output=embed&hl=ko`;

  return (
    <section
      className="px-8 py-16"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <p
        className="text-xs tracking-widest mb-8 text-center"
        style={{ letterSpacing: "0.3em", color: "var(--text-secondary)" }}
      >
        LOCATION
      </p>

      <div className="text-center mb-6">
        <p className="text-base font-medium" style={{ color: "var(--text-primary)" }}>
          {config.venue.name}
        </p>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          {config.venue.hall}
        </p>
        <p className="text-xs mt-2" style={{ color: "var(--accent)" }}>
          {config.venue.address}
        </p>
      </div>

      <div className="w-full overflow-hidden rounded mb-4" style={{ height: "220px", border: "1px solid var(--border)" }}>
        <iframe
          src={googleEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="예식장 위치"
        />
      </div>

      <div className="flex gap-2">
        <a
          href={kakaoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 text-center text-sm rounded transition-colors"
          style={{ border: "1px solid var(--border)", color: "var(--text-secondary)" }}
        >
          카카오맵
        </a>
        <a
          href={naverUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 text-center text-sm rounded transition-colors"
          style={{ border: "1px solid var(--border)", color: "var(--text-secondary)" }}
        >
          네이버지도
        </a>
      </div>
    </section>
  );
}
