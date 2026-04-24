export default function GallerySection() {
  const placeholders = Array.from({ length: 6 });

  return (
    <section
      className="py-16"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <p
        className="text-xs tracking-widest mb-8 text-center"
        style={{ letterSpacing: "0.3em", color: "var(--text-secondary)" }}
      >
        GALLERY
      </p>

      <div className="grid grid-cols-3 gap-0.5 px-0.5">
        {placeholders.map((_, i) => (
          <div
            key={i}
            className="aspect-square flex items-center justify-center"
            style={{ backgroundColor: "#f0ede8" }}
          >
            <span style={{ color: "#d6d1ca", fontSize: "11px" }}>photo</span>
          </div>
        ))}
      </div>

      <p
        className="text-xs text-center mt-5 px-8"
        style={{ color: "#c5bfb8" }}
      >
        사진을 넣어주시면 갤러리가 완성됩니다
      </p>
    </section>
  );
}
