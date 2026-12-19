const statuses = [
  {
    title: "Try the preview",
    body: "Click through a working preview with sample accounts, cases, policies, and review decisions.",
    link: { label: "Open the product preview", href: "/dashboard" },
  },
  {
    title: "Join as a design partner",
    body: "Bring us the abuse problem your users feel most, and we'll set up a focused pilot around it together.",
  },
  {
    title: "Early access",
    body: "Veras is being built alongside its first platform partners. Automated workflows, vendor checks, and integrations are rolled out per pilot rather than self-serve GA.",
  },
];

export function Availability() {
  return (
    <section
      id="availability"
      aria-labelledby="availability-heading"
      className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10"
    >
      <div className="grid gap-8 border-t border-stone-300 pt-10 lg:grid-cols-[1fr_3fr] lg:gap-12">
        <h2
          id="availability-heading"
          className="veras-minor-title font-semibold tracking-[-0.02em] text-white"
        >
          Where Veras is today
        </h2>
        <dl className="m-0 grid gap-8 sm:grid-cols-3">
          {statuses.map(({ title, body, link }) => (
            <div key={title}>
              <dt className="text-sm font-semibold text-white">{title}</dt>
              <dd className="m-0 mt-2 text-sm leading-6 text-neutral-400">
                {body}
                {link && (
                  <a
                    href={link.href}
                    className="mt-2 block font-semibold text-indigo-400"
                  >
                    {link.label}
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
