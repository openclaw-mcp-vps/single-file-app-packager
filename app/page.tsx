export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-20">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] text-[#58a6ff] text-xs font-semibold tracking-widest uppercase border border-[#30363d]">
          Developer Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
          Package Web Apps Into{" "}
          <span className="text-[#58a6ff]">Single Files</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 leading-relaxed">
          Upload your HTML, CSS, and JS — or a zip archive — and get back a single
          self-contained executable. Powered by redbean technology. No server setup,
          no runtime dependencies.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant access.</p>
      </section>

      {/* How it works */}
      <section className="max-w-2xl w-full mb-20">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">How It Works</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { step: "1", title: "Upload", desc: "Drop your HTML/CSS/JS files or a zip archive into the dashboard." },
            { step: "2", title: "Package", desc: "We run your app through an isolated container and bundle everything." },
            { step: "3", title: "Download", desc: "Grab your single executable and ship it anywhere — no install needed." }
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-[#58a6ff] font-bold text-lg mb-1">{step}. {title}</div>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full mb-20" id="pricing">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            {[
              "Unlimited packaging jobs",
              "Zip & folder uploads",
              "Isolated container builds",
              "Instant download links",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full mb-16" id="faq">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What is a single-file executable?",
              a: "It's a self-contained binary (based on redbean) that includes your entire web app. You run it directly — no web server, no Node.js, no dependencies required."
            },
            {
              q: "What file formats can I upload?",
              a: "You can upload individual HTML, CSS, and JS files, or bundle everything into a .zip archive. We handle the rest."
            },
            {
              q: "Can I cancel my subscription?",
              a: "Yes, anytime from your billing portal. You keep access until the end of your billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Single-File App Packager. All rights reserved.
      </footer>
    </main>
  );
}
