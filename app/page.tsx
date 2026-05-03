export default function Home() {
  const faqs = [
    {
      q: 'How do I start capturing webhooks?',
      a: 'After subscribing, you get a unique URL per endpoint. Point your webhook source at it and payloads appear in your dashboard instantly.'
    },
    {
      q: 'How does the visual diff work?',
      a: 'Paste or select an expected payload, then compare it against any captured payload. Field-level diffs are highlighted so breaking changes are obvious at a glance.'
    },
    {
      q: 'What counts as a breaking change alert?',
      a: 'We detect removed fields, type changes, and new required fields across consecutive payloads and notify you via email or Slack immediately.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Debug Webhooks with{' '}
          <span className="text-[#58a6ff]">Visual Diff Tools</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Capture every webhook payload, compare expected vs actual side-by-side,
          track schema drift over time, and get instant alerts on breaking changes.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start Inspecting — $12/mo
        </a>
        <div className="mt-14 rounded-xl border border-[#30363d] bg-[#161b22] p-6 text-left font-mono text-sm overflow-x-auto">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
          </div>
          <div className="space-y-1">
            <p className="text-[#8b949e]">// Incoming payload — 2 breaking changes detected</p>
            <p><span className="text-[#ff7b72]">- "amount": 1000</span></p>
            <p><span className="text-[#3fb950]">+ "amount": "1000"</span>  <span className="text-[#8b949e]">// type changed: number → string</span></p>
            <p><span className="text-[#ff7b72]">- "currency": "USD"</span></p>
            <p className="text-[#8b949e]">  // field removed</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#58a6ff] bg-[#161b22] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited webhook endpoints',
              'Visual payload diff tool',
              'Schema change tracking',
              'Breaking change alerts (email + Slack)',
              '30-day payload history',
              'JSON & form-encoded support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Webhook Payload Inspector. All rights reserved.
      </footer>
    </main>
  )
}
