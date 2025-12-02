export default function Home() {
  const products = [
    {
      name: "AI Resume Roaster",
      description:
        "Brutally honest AI feedback on resumes. Get roasted, get hired.",
      mrr: "$5,240",
      tag: "HR Tech",
    },
    {
      name: "Local Lead Blaster",
      description:
        "Scrape & enrich local business leads with AI. 10k leads/day.",
      mrr: "$5,890",
      tag: "Lead Gen",
    },
    {
      name: "Prompt to Product",
      description: "Turn AI prompts into micro-SaaS in 48hrs. Copilot-powered.",
      mrr: "$5,150",
      tag: "Dev Tools",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="px-4 py-20 md:py-32 max-w-6xl mx-auto">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="text-monokai-green">Indie SaaS Lab</span>
          </h1>
          <h2 className="text-2xl md:text-4xl font-bold text-monokai-yellow">
            Rapid SaaS Weaponization: 48-Hour MVPs → $50k Flips
          </h2>
          <p className="text-lg md:text-xl text-monokai-comment max-w-2xl mx-auto">
            Portfolio of{" "}
            <span className="text-monokai-purple font-semibold">500+</span>{" "}
            AI-powered micro-SaaS tools built with Copilot. Each product shipped
            in 48 hours, battle-tested, ready to scale.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-4 py-16 max-w-6xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-bold text-monokai-pink mb-12 text-center">
          Featured MVPs Ready to Flip
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-monokai-surface border border-monokai-comment/30 rounded-lg p-6 hover:border-monokai-green transition-all hover:shadow-lg hover:shadow-monokai-green/20"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs bg-monokai-darker text-monokai-blue px-3 py-1 rounded-full">
                  {product.tag}
                </span>
                <span className="text-monokai-green font-bold text-lg">
                  {product.mrr}{" "}
                  <span className="text-xs text-monokai-comment">MRR</span>
                </span>
              </div>
              <h4 className="text-xl font-bold text-monokai-orange mb-2">
                {product.name}
              </h4>
              <p className="text-monokai-text/80 text-sm leading-relaxed">
                {product.description}
              </p>
              <div className="mt-4 pt-4 border-t border-monokai-comment/20">
                <span className="text-xs text-monokai-purple">
                  ✓ 48hr build • ✓ Live users • ✓ Revenue
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <p className="text-monokai-comment text-sm">
            <span className="text-monokai-yellow font-semibold">497 more</span>{" "}
            MVPs available in the lab
          </p>
        </div>
      </section>

      {/* Footer with Email Signup */}
      <footer className="px-4 py-16 bg-monokai-darker border-t border-monokai-comment/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-8">
            <h3 className="text-2xl font-bold text-monokai-blue">
              Get Notified When New MVPs Drop
            </h3>
            <form
              action="https://formspree.io/f/xeoykrpd"
              method="POST"
              className="max-w-md mx-auto"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-4 py-3 bg-monokai-surface border border-monokai-comment/50 rounded text-monokai-text placeholder-monokai-comment focus:outline-none focus:border-monokai-green transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-monokai-green text-monokai-bg font-bold rounded hover:bg-monokai-yellow transition-colors"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-monokai-comment mt-3">
                Weekly updates on new SaaS launches & flip opportunities
              </p>
            </form>

            <div className="pt-8 space-y-4">
              <p className="text-monokai-pink font-semibold">
                🔥 Listings on{" "}
                <a
                  href="https://acquire.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-monokai-orange transition-colors"
                >
                  Acquire.com
                </a>
              </p>
              <div className="flex justify-center gap-6 text-sm text-monokai-comment">
                <span>Built with Next.js + Copilot</span>
                <span>•</span>
                <span>© 2025 Indie SaaS Lab</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
