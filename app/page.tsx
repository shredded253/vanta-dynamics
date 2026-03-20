export default function Home() {
  const products = [
    {
      title: "Performance Gauges",
      text: "Custom driver-focused digital displays designed to blend cleanly into the interior while showing the data that matters.",
    },
    {
      title: "Prototype Development",
      text: "From concept sketches to functional housings and electronics integration, built with an engineering-first mindset.",
    },
    {
      title: "Automotive Innovation",
      text: "Focused on modern enthusiast platforms, premium fitment, and purposeful upgrades that feel OEM-plus.",
    },
  ];

  const features = [
    "Clean OEM-inspired design",
    "Prototype-driven development",
    "Performance-focused engineering",
    "Premium fit and finish",
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.2em] text-white/70">
              Vanta Dynamics
            </div>

            <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
              Precision-built performance products.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
              Vanta Dynamics creates refined automotive products with a focus on
              clean design, functional engineering, and enthusiast-driven
              performance.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-2xl bg-white px-6 py-3 text-sm font-medium text-black"
              >
                View Products
              </a>
              <a
                href="#about"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="products"
        className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-white/45">
          What We Build
        </p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
          Designed for enthusiasts who care about the details.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {products.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="mb-5 h-40 rounded-2xl border border-white/10 bg-white/5" />
              <h3 className="text-xl font-medium">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:px-10 lg:grid-cols-2 lg:px-16">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">
              About
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Engineering-first products with a premium feel.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">
              Every product begins as a concept, moves through iterative
              prototyping, and is refined with both aesthetics and functionality
              in mind.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/30 p-7">
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">
              Core Principles
            </p>
            <div className="mt-6 space-y-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white/80"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-white/45">
            Coming Soon
          </p>
          <h2 className="mt-3 text-3xl font-semibold">
            New product drops and development updates.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-8 text-white/70">
            Follow Vanta Dynamics as new products move from prototype to release.
          </p>
        </div>
      </section>
    </div>
  );
}