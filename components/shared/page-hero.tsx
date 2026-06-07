interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

/** Compact dark page header used at the top of inner pages. */
export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-brand-gradient text-white">
      <div className="container py-16 md:py-20">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold-300">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-serif text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-green-100">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
