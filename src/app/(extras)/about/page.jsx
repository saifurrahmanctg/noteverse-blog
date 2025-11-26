export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-4">
      {/* PAGE HEADER */}
      <h1 className="text-4xl font-bold text-center mb-4">About Us</h1>
      <p className="text-center text-muted-foreground max-w-2xl mx-auto">
        Welcome to <span className="font-semibold">NoteVerse</span> — your
        modern space for inspiration, knowledge, and meaningful stories.
      </p>

      {/* SECTION 1 */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          At NoteVerse, our mission is to empower writers, creators, and
          thinkers to share their ideas with the world. Whether you're here to
          learn, explore new perspectives, or tell your own story, we aim to
          provide a clean, modern, and enjoyable reading experience.
        </p>
      </section>

      {/* SECTION 2 */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-3">What We Do</h2>
        <ul className="list-disc ml-6 text-muted-foreground leading-relaxed">
          <li>Deliver high-quality, well-structured blog articles</li>
          <li>Provide a smooth and elegant reading experience</li>
          <li>Highlight creative voices and fresh perspectives</li>
          <li>Offer a platform where ideas can grow and connect</li>
        </ul>
      </section>

      {/* SECTION 3 */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-3">Our Story</h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          NoteVerse started as a simple idea — a place to collect and share
          content that matters. Over time, it grew into a modern blogging
          platform focused on simplicity, speed, and user-friendly design.
          Today, we continue to evolve while staying true to what matters most:
          meaningful content.
        </p>
      </section>

      {/* SECTION 4 */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-3">Why NoteVerse?</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="p-5 border rounded-lg bg-base-100 shadow-sm">
            <h3 className="font-semibold text-lg mb-1">✨ Clean & Minimal</h3>
            <p className="text-sm text-muted-foreground">
              Designed for readability — no distractions, only content.
            </p>
          </div>
          <div className="p-5 border rounded-lg bg-base-100 shadow-sm">
            <h3 className="font-semibold text-lg mb-1">⚡ Fast & Modern</h3>
            <p className="text-sm text-muted-foreground">
              Powered by Next.js for speed, performance, and SEO.
            </p>
          </div>
          <div className="p-5 border rounded-lg bg-base-100 shadow-sm">
            <h3 className="font-semibold text-lg mb-1">📝 Easy to Read</h3>
            <p className="text-sm text-muted-foreground">
              Beautiful typography and layout optimized for long-form content.
            </p>
          </div>
          <div className="p-5 border rounded-lg bg-base-100 shadow-sm">
            <h3 className="font-semibold text-lg mb-1">🌎 Community Driven</h3>
            <p className="text-sm text-muted-foreground">
              Built for creators, readers, and everyone in between.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="mt-16 text-center">
        <h2 className="text-2xl font-semibold mb-3">Want to Get in Touch?</h2>
        <p className="text-muted-foreground mb-5">
          We're always open to feedback, collaboration, or questions.
        </p>
        <a href="/contact" className="btn btn-primary">
          Contact Us
        </a>
      </section>
    </div>
  );
}
