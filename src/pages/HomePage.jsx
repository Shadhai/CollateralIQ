import React from 'react'

export default function HomePage({ navigate }) {
  return (
    <main className="blueprint-grid min-h-screen">
      {/* ── HERO ── */}
      <section className="relative pt-20 pb-32 px-12 max-w-screen-2xl mx-auto overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#eceef1] rounded-full text-xs font-bold tracking-widest text-[#43474f] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#88d982]"></span>
              Institutional Grade Intelligence
            </div>
            <h1 className="text-6xl font-extrabold tracking-tighter text-[#001736] leading-[1.1]">
              Institutional-Grade Valuation.<br />
              <span className="text-[#7594ca]">Built for Indian Secured Lending.</span>
            </h1>
            <p className="text-lg text-[#4c616c] leading-relaxed max-w-xl">
              AI-powered collateral valuation combined with real-time liquidity intelligence to transform NBFC asset monitoring and underwriting precision.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => navigate('dashboard')}
                className="gradient-primary text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 shadow-lg"
                style={{boxShadow:'0 8px 24px rgba(0,23,54,0.2)'}}
              >
                Launch Dashboard <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button
                onClick={() => navigate('cinematic')}
                className="bg-[#e6e8eb] text-[#001736] px-8 py-4 rounded-xl font-bold flex items-center gap-3 border border-[#c4c6d0]/20 hover:bg-[#e0e3e6] transition-colors"
              >
                Watch Overview <span className="material-symbols-outlined">play_circle</span>
              </button>
            </div>
            <div className="flex items-center gap-8 pt-8 border-t border-[#c4c6d0]/15">
              <div className="flex items-center gap-2 opacity-60">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span className="text-xs font-bold uppercase tracking-wider">RBI LTV Aligned</span>
              </div>
              <div className="flex items-center gap-2 opacity-60">
                <span className="material-symbols-outlined text-sm">gavel</span>
                <span className="text-xs font-bold uppercase tracking-wider">IVS 2024 Compliant</span>
              </div>
              <div className="flex items-center gap-2 opacity-60">
                <span className="material-symbols-outlined text-sm">security</span>
                <span className="text-xs font-bold uppercase tracking-wider">SOC2 Certified</span>
              </div>
            </div>
          </div>

          {/* Right – Dashboard Preview Card */}
          <div className="relative">
            <div className="glass-card p-8 rounded-3xl border border-white/40 shadow-2xl space-y-6 relative z-10">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold text-[#43474f] uppercase tracking-widest">Liquidity Index</h3>
                  <p className="text-4xl font-extrabold text-[#001736]">72/100</p>
                </div>
                <div className="text-right">
                  <h3 className="text-sm font-bold text-[#43474f] uppercase tracking-widest">Confidence</h3>
                  <p className="text-2xl font-bold text-[#003408]">0.85</p>
                </div>
              </div>
              <div className="h-40 bg-[#f2f4f7] rounded-xl relative overflow-hidden">
                <img
                  className="w-full h-full object-cover opacity-80"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8d6V272F7CaCwY4pEYMZmDycsI0QJa6d1tpjuxLaBuZ1EH3AZfxbhLtaJK8rLi3RR-XgysW6S_SZZfc1YgniIzCv0W6hhCeJj3IR4vRmqdqH7q8AZ_o9q-UefKyZo_qym6BHPFCVKvlms1tWdxsOW3bslIyNlsVo5XXNSwMvmKWDLpGzUcHv7OIS9ECJ0i4cKlaUq2Uy8eVUOB3LHbMhwQq3Gt9eA8qA7dd5ALJ1D3NdY3Ofth09HfitYcF8_QHlS3J2BnNy1LE0"
                  alt="data visualization"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#f7f9fc] rounded-xl border border-[#c4c6d0]/10">
                  <p className="text-[10px] font-bold text-[#4c616c] uppercase tracking-widest mb-1">Market Velocity</p>
                  <p className="text-lg font-bold text-[#001736]">High (+12%)</p>
                </div>
                <div className="p-4 bg-[#f7f9fc] rounded-xl border border-[#c4c6d0]/10">
                  <p className="text-[10px] font-bold text-[#4c616c] uppercase tracking-widest mb-1">Exit Risk</p>
                  <p className="text-lg font-bold text-[#ba1a1a]">Moderate</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#002b5b]/5 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Hero Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          {[
            { label: 'Valuation Variance', value: '42%', tag: 'Reduced' },
            { label: 'Turnaround Time', value: '<2 min', tag: 'Instant' },
            { label: 'Accuracy Rate', value: '89%', tag: 'Market Fit' },
          ].map((s) => (
            <div key={s.label} className="bg-white p-8 rounded-2xl border border-[#c4c6d0]/5 shadow-sm">
              <p className="text-[#4c616c] font-bold text-xs uppercase tracking-widest mb-2">{s.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-[#001736]">{s.value}</span>
                <span className="text-[#003408] font-bold text-sm">{s.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="w-full bg-[#001736] text-white/70 py-3 overflow-hidden whitespace-nowrap border-y border-[#002b5b]">
        <div className="flex gap-12 animate-marquee">
          {[
            { city: 'MUMBAI RES:', price: '₹14,200/sqft', trend: '▲ 1.2%', color: '#88d982' },
            { city: 'DELHI NCR:', price: '₹8,450/sqft', trend: '▼ 0.4%', color: '#b4cad6' },
            { city: 'BENGALURU:', price: '₹9,100/sqft', trend: '▲ 0.8%', color: '#88d982' },
            { city: 'PUNE COM:', price: '₹11,200/sqft', trend: '-- 0.0%', color: 'rgba(255,255,255,0.4)' },
            { city: 'CHENNAI:', price: '₹7,800/sqft', trend: '▲ 2.1%', color: '#88d982' },
            { city: 'MUMBAI RES:', price: '₹14,200/sqft', trend: '▲ 1.2%', color: '#88d982' },
            { city: 'DELHI NCR:', price: '₹8,450/sqft', trend: '▼ 0.4%', color: '#b4cad6' },
            { city: 'BENGALURU:', price: '₹9,100/sqft', trend: '▲ 0.8%', color: '#88d982' },
            { city: 'PUNE COM:', price: '₹11,200/sqft', trend: '-- 0.0%', color: 'rgba(255,255,255,0.4)' },
            { city: 'CHENNAI:', price: '₹7,800/sqft', trend: '▲ 2.1%', color: '#88d982' },
          ].map((t, i) => (
            <span key={i} className="flex items-center gap-2">
              <strong className="text-white">{t.city}</strong> {t.price}{' '}
              <span className="text-xs" style={{ color: t.color }}>{t.trend}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── PROBLEM / SOLUTION ── */}
      <section className="py-32 px-12 max-w-screen-2xl mx-auto border-t border-[#c4c6d0]/10">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-[#001736] leading-tight">
            Most Valuation Tools Answer Only Half the Question.
          </h2>
          <p className="text-[#4c616c] mt-4 text-lg">Traditional appraisal systems tell you what a property is worth today. We tell you how fast you can turn it into cash.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-px bg-[#c4c6d0]/20 rounded-3xl overflow-hidden border border-[#c4c6d0]/20 shadow-xl">
          {/* Pain */}
          <div className="bg-[#f2f4f7] p-12 lg:p-16">
            <h3 className="text-[#4c616c] font-bold text-xs uppercase tracking-[0.2em] mb-8">The Legacy Barrier</h3>
            <ul className="space-y-8">
              {[
                { icon: 'error_outline', title: 'Broker Variance', desc: 'Local appraisals vary by up to 25% based on individual broker bias and selective data points.' },
                { icon: 'schedule', title: 'Lagging Circle Rates', desc: 'Government benchmarks often lag real market shifts by 12–24 months, leading to inflated LTVs.' },
                { icon: 'visibility_off', title: 'Liquidity Blindspots', desc: 'Zero visibility into asset resale velocity during distress, causing severe recovery delays.' },
              ].map((item) => (
                <li key={item.title} className="flex gap-6">
                  <span className="material-symbols-outlined text-[#ba1a1a] mt-1">{item.icon}</span>
                  <div>
                    <p className="font-bold text-[#001736] text-lg">{item.title}</p>
                    <p className="text-[#43474f] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          {/* Solution */}
          <div className="bg-white p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#003408]/5 rounded-full blur-3xl"></div>
            <h3 className="text-[#003408] font-bold text-xs uppercase tracking-[0.2em] mb-8">The CollateralIQ Edge</h3>
            <ul className="space-y-8 relative z-10">
              {[
                { icon: 'check_circle', title: 'Data-Led Valuation', desc: 'Aggregated data from 450+ sources including satellite imagery, registry records, and transaction logs.' },
                { icon: 'speed', title: 'Liquidity Indexing', desc: 'Proprietary scoring of asset fungibility based on absorption rates and historical distress outcomes.' },
                { icon: 'psychology', title: 'Exit Modeling', desc: 'Automated simulation of recovery scenarios to ensure SARFAESI actions are precise and profitable.' },
              ].map((item) => (
                <li key={item.title} className="flex gap-6">
                  <span className="material-symbols-outlined text-[#003408] mt-1">{item.icon}</span>
                  <div>
                    <p className="font-bold text-[#001736] text-lg">{item.title}</p>
                    <p className="text-[#43474f] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-32 px-12 max-w-screen-2xl mx-auto bg-[#f2f4f7]/50">
        <div className="text-center mb-20">
          <h2 className="text-[#4c616c] font-bold text-xs uppercase tracking-[0.3em] mb-4">Operational Workflow</h2>
          <p className="text-4xl font-extrabold text-[#001736] tracking-tight">The Architectural Precision of Data</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-[#c4c6d0]/30 -z-10 -translate-y-1/2"></div>
          {[
            { num: '01', bg: '#002b5b', title: 'Input Intelligence', desc: 'Property identifiers, structural parameters, and Tier-ranking are ingested via API or manual entry.', tags: ['GEO-TAGGING', 'REGISTRY DB'], dark: false },
            { num: '02', bg: '#003408', title: 'Engine Processing', desc: 'Our neural network runs regression, survival analysis, and localized spatial autocorrelation.', tags: ['NEURAL NET', 'ML CLUSTERING'], dark: true },
            { num: '03', bg: '#002b5b', title: 'Actionable Output', desc: 'Comprehensive valuation ranges, liquidity scores, and distress-adjusted indices in JSON or PDF.', tags: ['API EXPORT', 'RISK SCORE'], dark: false },
          ].map((card, i) => (
            <div key={card.num} className={`bg-white p-10 rounded-2xl border ${i === 1 ? 'border-[#002b5b] shadow-xl scale-105' : 'border-[#c4c6d0]/10 shadow-sm'} relative`}>
              <div className="w-12 h-12 text-white rounded-lg flex items-center justify-center font-bold mb-8 shadow-md text-sm"
                   style={{ background: card.bg }}>
                {card.num}
              </div>
              <h4 className="text-xl font-bold text-[#001736] mb-4">{card.title}</h4>
              <p className="text-[#43474f] text-sm leading-relaxed mb-6">{card.desc}</p>
              <div className="flex gap-2 flex-wrap">
                {card.tags.map((t) => (
                  <span key={t} className={`px-2 py-1 text-[10px] font-bold rounded ${card.dark ? 'bg-[#003408] text-white' : 'bg-[#eceef1] text-[#4c616c]'}`}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURE GRID ── */}
      <section className="py-32 px-12 max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-[#001736] tracking-tight">The Core Infrastructure.</h2>
            <p className="text-[#4c616c] mt-4">Modular features designed to sit atop your existing Loan Origination Systems (LOS).</p>
          </div>
          <button className="text-[#001736] font-bold border-b-2 border-[#001736] pb-1 flex items-center gap-2 hover:opacity-70">
            Explore Technical Specs <span className="material-symbols-outlined text-sm">open_in_new</span>
          </button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: 'analytics', title: 'Valuation Intelligence', desc: 'Precise market values derived from millions of real-world transactions and historical price indices.' },
            { icon: 'water_drop', title: 'Liquidity Analytics', desc: 'Analyze the Time-to-Liquidate (TTL) for properties based on hyper-local absorption trends.' },
            { icon: 'verified_user', title: 'Risk & Compliance', desc: 'Stay compliant with RBI and NHB guidelines with automated audit trails and standardized reports.' },
            { icon: 'exit_to_app', title: 'Exit Strategy', desc: 'Detailed modeling of distressed sale values to determine the actual recovery potential of any asset.' },
            { icon: 'monitoring', title: 'Anomaly Detection', desc: 'AI filters that flag suspicious valuations, fraudulent listings, and non-conforming collateral.' },
            { icon: 'integration_instructions', title: 'Integration Ready', desc: 'RESTful APIs that plug directly into your underwriting workflow without replacing existing stacks.' },
          ].map((f) => (
            <div key={f.title} className="p-8 hover:bg-[#f2f4f7] rounded-3xl transition-all border border-transparent hover:border-[#c4c6d0]/20 group">
              <div className="w-14 h-14 bg-[#eceef1] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white transition-colors">
                <span className="material-symbols-outlined text-[#001736] text-3xl">{f.icon}</span>
              </div>
              <h4 className="text-xl font-bold text-[#001736] mb-3">{f.title}</h4>
              <p className="text-[#43474f] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SAMPLE OUTPUT ── */}
      <section className="py-32 px-12 bg-[#001736] relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative z-10 text-white">
            <h2 className="text-4xl font-extrabold tracking-tighter mb-6">The Ledger-Standard Output.</h2>
            <p className="text-white/70 text-lg mb-10">Generate immutable, data-backed reports that stand up to institutional scrutiny. Our output isn't just a number; it's an evidence chain.</p>
            <div className="space-y-4">
              {['Confidence Matrix Overlays', 'Hyper-local Comparables (Comps)', 'Liquidity Absorption Heatmaps'].map((item) => (
                <div key={item} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="material-symbols-outlined text-[#88d982]">check_circle</span>
                  <span className="text-white/90 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#f7f9fc] p-10 rounded-2xl shadow-2xl relative z-10 lg:rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="flex justify-between items-center mb-10 border-b border-[#c4c6d0]/10 pb-6">
              <div className="text-xs font-bold text-[#4c616c] tracking-widest">CIQ-VALUATION-REPORT</div>
              <div className="text-xs font-bold text-[#001736] tracking-widest">ASSET ID: #4492-BX</div>
            </div>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <p className="text-[10px] font-bold text-[#4c616c] uppercase tracking-[0.2em] mb-2">Market Range</p>
                <p className="text-2xl font-extrabold text-[#001736]">₹8.2Cr - ₹8.9Cr</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-[#4c616c] uppercase tracking-[0.2em] mb-2">Confidence</p>
                <p className="text-2xl font-extrabold text-[#003408]">HIGH (94%)</p>
              </div>
            </div>
            <div className="p-6 bg-[#eceef1] rounded-xl mb-6">
              <p className="text-xs font-bold text-[#001736] mb-4">LIQUIDITY ABSORPTION HEATMAP</p>
              <img className="w-full h-32 object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBysXOww9AgUCxA5cX0dfIDYhk6znl-S6wAJ5Ynw8vhR0zKJ8TO5COBvvwN2bVqpO0hh7cFrpUzFrtHcVRoxm-D36D26YsiQBtmuXO_lV2enzU7X9E4RB0rZPyM7unkNayeqB8HFOFkFibiwKzGq9-gnsKviPDB2NTCUfL7hBLE0F2wqDC0Zedx6GJgfvSQDJ9emNMV0L1WM8ouPCgZDkEAQiTU8dAFJb_VUBg588cqFIeZJLSIZtEwTrOIv7yylYGzs_AP9PVCXVM" alt="heatmap" />
            </div>
            <div className="bg-[#001b3d] p-4 rounded-lg text-[10px] font-mono text-[#a9c7ff]">
              {`{"valuation_id": "CIQ-8821", "confidence": 0.94, "status": "APPROVED"}`}
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#002b5b]/40 to-transparent pointer-events-none"></div>
      </section>

      {/* ── USE CASES ── */}
      <section className="py-32 px-12 max-w-screen-2xl mx-auto border-t border-[#c4c6d0]/10">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold text-[#001736] tracking-tight">Institutional Adoption.</h2>
          <p className="text-[#4c616c] mt-4 max-w-xl mx-auto">Tailored intelligence for every vertical in the Indian lending ecosystem.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'LAP Underwriting', desc: 'Automate Loan Against Property valuation with multi-source verification and fraud detection for retail teams.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBw7Ouv3QW7eE-hBv_UdixLdCe-_I9Te6XKQZ_I3NsFBuiNRXKqK60KnCEH57uipN7730rOIhDHoUP0B1TzLorCTQIXWvhq8iiy7t9ETJa7g_neJU0Vd_aW-tSRkeySvwicfusV7Qj_myapTViwDz0mTDh8nn3F_L3JTzN4WHYv-M43OdgPs2qvJbTTCXErBnhKAIy3XcwzmMlXgdP65jMA1O8dHeRg5dtZsi5sAY1BU3hf2evXkZRK-3YGFBTCVQdsJDdXDya2-VI' },
            { title: 'Risk & Collections', desc: 'Monitor portfolio health in real-time. Identify high-risk segments before market shifts impact recovery.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxoL0TXvK_qD1hiRy7qb4GzrYDOrQXojI4SiJcTld1n-2-yamgixesOq4Jid43gq7lVTO2CNZN19Y6QapNgsMFLGdqDQQXg7bVdXVXxpDLjUzj-jApiwSvHXepGR2tHsqSyiCbXAdMTQC-x6U5lev5mHVSCgc2PcIJaCEBmhZWdliCtqdmTjmCv5Vn2PKAuYsqqiLnQcIdWVJE6xhMuybCZRuFEbB29gEepp_fY19AV69FnNcAcXz5WVsjevGMfIKT4lHk0NEjGVw' },
            { title: 'Fintech & Platforms', desc: 'Embed high-velocity valuation APIs directly into your digital-first lending platform for instant sanctions.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9D6x_gLc3p7__F5POls0o9GHum8N26M2nf0L7zn16va9QbxhwUbeTuSWOG1L0RsZD1vcZqIHsJjErsqyqGNyFhDy718hiYK34OHUUrtCmzLkkoHYLhx_gmmdHxQUdsoNnAQoSlGNOsJkvZGo6pNTUn0CBaZuVyzuzp8OEQ9zCUEg4dCjbNS39dMynsxlBNp-sxSAWc8k6LT9Z_asn_1x5TxNaMbX7F0KJPyceTHqyfhCfIQeSMJZqqPN1c8mPbSFOcp9RdKohn00' },
          ].map((uc) => (
            <div key={uc.title} className="flex flex-col bg-[#f2f4f7] p-10 rounded-3xl border border-[#c4c6d0]/10 group hover:bg-white hover:shadow-2xl transition-all">
              <div className="mb-10 w-full h-48 overflow-hidden rounded-2xl">
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" src={uc.img} alt={uc.title} />
              </div>
              <h3 className="text-2xl font-bold text-[#001736] mb-4">{uc.title}</h3>
              <p className="text-[#43474f] text-sm leading-relaxed mb-10 flex-grow">{uc.desc}</p>
              <a className="text-[#001736] font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all" href="#">
                View Solution <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ── TRUST ── */}
      <section className="py-32 px-12 max-w-screen-2xl mx-auto border-t border-[#c4c6d0]/10">
        <div className="grid lg:grid-cols-4 gap-12">
          {[
            { icon: 'visibility', title: 'Methodological Transparency', desc: 'Full white-box models. Every valuation comes with an evidence trail of sources and weights.' },
            { icon: 'gavel', title: 'Regulatory Compliance', desc: 'Built to meet NHB/RBI standards for automated valuation models (AVMs) in digital lending.' },
            { icon: 'lock_open', title: 'Data Privacy', desc: 'Enterprise-grade encryption and PII sanitization. Your portfolio data stays isolated and secure.' },
            { icon: 'chat_bubble', title: 'Explainable AI', desc: 'Decisions interpreted in plain English, allowing credit committees to validate AI outputs instantly.' },
          ].map((t) => (
            <div key={t.title}>
              <div className="w-12 h-12 bg-[#eceef1] flex items-center justify-center rounded-xl mb-6">
                <span className="material-symbols-outlined text-[#001736]">{t.icon}</span>
              </div>
              <h4 className="text-lg font-bold text-[#001736] mb-3 leading-tight">{t.title}</h4>
              <p className="text-[#43474f] text-sm leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-32 px-12 bg-[#f7f9fc] relative text-center">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none blueprint-grid"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-5xl font-extrabold text-[#001736] tracking-tighter mb-8">Ready to Lend with Confidence?</h2>
          <p className="text-xl text-[#4c616c] mb-12 max-w-2xl mx-auto">Join India's leading NBFCs in modernizing collateral risk assessment with The Architectural Ledger.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="ledger-gradient text-white px-10 py-5 rounded-xl font-bold shadow-2xl hover:scale-105 transition-all">
              Request Institutional Demo
            </button>
            <button className="bg-white text-[#001736] border border-[#c4c6d0]/30 px-10 py-5 rounded-xl font-bold hover:bg-[#eceef1] transition-all">
              Speak with an Expert
            </button>
          </div>
          <div className="mt-20 flex justify-center items-center gap-12 opacity-40">
            {['ISO 27001', 'PCI DSS', 'CERT-IN AUDITED'].map((b) => (
              <div key={b} className="text-xs font-bold uppercase tracking-widest">{b}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="w-full py-16 px-12 bg-[#f7f9fc] border-t border-[#eceef1] text-sm tracking-wide uppercase font-semibold">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full max-w-screen-2xl mx-auto">
          <div className="text-slate-400">© 2024 CollateralIQ Architectural Ledger. All rights reserved.</div>
          <div className="flex gap-8">
            {['Methodology', 'Data Privacy', 'Terms of Service', 'API Documentation'].map((l) => (
              <a key={l} className="text-slate-400 hover:text-[#001736] transition-colors" href="#">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  )
}
