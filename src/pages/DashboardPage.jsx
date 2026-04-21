import React, { useState } from 'react'

const TIERS = ['PRIME', 'EMERGING', 'STABLE', 'DECLINING']
const SCENARIOS = ['CONSERVATIVE', 'BASE CASE', 'OPTIMISTIC']

export default function DashboardPage({ navigate }) {
  const [selectedTier, setSelectedTier] = useState('PRIME')
  const [selectedScenario, setSelectedScenario] = useState('BASE CASE')

  return (
    <div className="flex min-h-screen bg-[#f7f9fc]">
      {/* ── SIDEBAR ── */}
      <aside className="bg-[#f2f4f7] h-screen w-64 fixed left-0 top-16 border-r border-[#c4c6d0]/15 pt-8 flex flex-col z-40">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3 mb-1">
            <span className="material-symbols-outlined text-[#001736] text-2xl">account_balance</span>
            <span className="text-lg font-black text-[#001736]">Lender Portal</span>
          </div>
          <p className="text-[10px] text-[#43474f] tracking-widest opacity-70">INSTITUTIONAL GRADE</p>
        </div>

        <nav className="flex-grow space-y-1">
          <a className="bg-white text-[#001736] font-bold shadow-sm py-3 px-6 flex items-center gap-3 border-r-4 border-[#001736]" href="#">
            <span className="material-symbols-outlined">add_chart</span><span>New Valuation</span>
          </a>
          <button
            onClick={() => navigate('report')}
            className="w-full text-left text-slate-600 py-3 px-6 flex items-center gap-3 hover:bg-[#e0e3e6] transition-all"
          >
            <span className="material-symbols-outlined">description</span><span>Reports</span>
          </button>
          <a className="text-slate-600 py-3 px-6 flex items-center gap-3 hover:bg-[#e0e3e6] transition-all" href="#">
            <span className="material-symbols-outlined">domain</span><span>Portfolio</span>
          </a>
        </nav>

        <div className="px-6 mt-4 mb-4">
          <button className="w-full ledger-gradient text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition-opacity text-sm">
            <span className="material-symbols-outlined text-sm">bolt</span> Express Valuation (15s)
          </button>
        </div>

        <div className="mt-auto border-t border-[#c4c6d0]/10 pb-4">
          <a className="text-slate-600 py-3 px-6 flex items-center gap-3 hover:bg-[#e0e3e6] transition-all" href="#">
            <span className="material-symbols-outlined text-lg">help</span><span>Help Center</span>
          </a>
          <a className="text-slate-600 py-3 px-6 flex items-center gap-3 hover:bg-[#e0e3e6] transition-all" href="#">
            <span className="material-symbols-outlined text-lg">logout</span><span>Sign Out</span>
          </a>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="ml-64 p-8 w-full">
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#001736] mb-2">Property Underwriting Dashboard</h1>
            <p className="text-[#43474f] flex items-center gap-2 text-sm">
              <span className="material-symbols-outlined text-sm">location_on</span>
              Skyline Heights, Sector 45, Gurugram • Asset ID: VAL-992034
            </p>
          </div>
          <div className="bg-[#e6e8eb] px-4 py-2 rounded-xl flex flex-col items-end border border-[#c4c6d0]/20 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-[#43474f] tracking-wider uppercase">
              Data Completeness <span className="text-[#005312]">85%</span>
            </div>
            <div className="text-sm font-semibold text-[#001736] mt-1">
              Est. Confidence:{' '}
              <span className="bg-[#003408] text-[#7594ca] px-2 rounded text-sm">0.72 – 0.78</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* ── LEFT COLUMN ── */}
          <div className="col-span-8 space-y-8">
            {/* Core Parameters */}
            <section className="bg-white rounded-xl p-8 shadow-sm border border-[#c4c6d0]/10">
              <div className="flex items-center gap-2 mb-6 text-[#43474f] border-b border-[#eceef1] pb-4">
                <span className="material-symbols-outlined">edit_note</span>
                <h2 className="text-xs font-bold uppercase tracking-widest">Property Core Parameters</h2>
              </div>
              <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                {/* Tier Selector */}
                <div className="col-span-2">
                  <label className="block text-[11px] font-bold text-[#43474f] uppercase mb-3 tracking-widest">
                    Micro-Market Tier (Required)
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {TIERS.map((tier) => (
                      <button
                        key={tier}
                        onClick={() => setSelectedTier(tier)}
                        className={`py-3 px-4 border-2 text-xs font-bold rounded-lg transition-all ${
                          selectedTier === tier
                            ? 'border-[#001736] bg-[#001736] text-white'
                            : 'border-[#c4c6d0]/20 text-[#43474f] hover:border-[#001736]/40'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-[#43474f]/70 italic">Drives base valuation multiplier and liquidity assumptions.</p>
                </div>
                {/* Area */}
                <div>
                  <label className="block text-[11px] font-bold text-[#43474f] uppercase mb-2 tracking-widest">Total Carpet Area (SQ.FT)</label>
                  <input
                    className="w-full bg-[#e6e8eb] border-b-2 border-transparent focus:border-[#001736] focus:outline-none rounded-t px-4 py-3 font-semibold text-lg"
                    type="number"
                    defaultValue="1250"
                  />
                </div>
                {/* Asset Type */}
                <div>
                  <label className="block text-[11px] font-bold text-[#43474f] uppercase mb-2 tracking-widest">Asset Type</label>
                  <select className="w-full bg-[#e6e8eb] border-b-2 border-transparent focus:border-[#001736] focus:outline-none rounded-t px-4 py-3 font-semibold">
                    <option>Residential Multi-Family</option>
                    <option>Premium Penthouse</option>
                    <option>Commercial Office</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Rental Economics */}
            <section className="bg-white rounded-xl p-8 shadow-sm border border-[#c4c6d0]/10">
              <div className="flex justify-between items-center mb-6 border-b border-[#eceef1] pb-4">
                <div className="flex items-center gap-2 text-[#43474f]">
                  <span className="material-symbols-outlined">payments</span>
                  <h2 className="text-xs font-bold uppercase tracking-widest">Rental Economics</h2>
                </div>
                <div className="flex items-center gap-3 bg-[#f2f4f7] px-3 py-1.5 rounded-full">
                  <span className="text-xs font-bold text-[#43474f]">Property is rented?</span>
                  <div className="w-10 h-5 bg-[#001d03] rounded-full relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <label className="block text-[11px] font-bold text-[#43474f] uppercase mb-2 tracking-widest">Monthly Rental Income (₹)</label>
                  <input className="w-full bg-[#e6e8eb] border-b-2 border-transparent focus:border-[#001736] focus:outline-none rounded-t px-4 py-3 font-semibold text-lg" defaultValue="75,000" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#43474f] uppercase mb-2 tracking-widest">Occupancy Status</label>
                  <select className="w-full bg-[#e6e8eb] border-b-2 border-transparent focus:border-[#001736] focus:outline-none rounded-t px-4 py-3 font-semibold">
                    <option>Occupied</option>
                    <option>Vacant</option>
                    <option>Lease Expiring &lt;6mo</option>
                  </select>
                </div>
                <div className="flex flex-col items-center justify-center bg-[#003408]/10 border border-[#003408]/20 rounded-xl p-4">
                  <span className="text-[10px] font-bold text-[#55a454] uppercase tracking-widest mb-1">Implied Yield</span>
                  <span className="text-3xl font-black text-[#55a454]">4.8%</span>
                </div>
              </div>
            </section>

            {/* Stress Scenario + Generate */}
            <div className="flex flex-col gap-6">
              <div className="bg-[#eceef1] rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#001736] tracking-widest uppercase">STRESS SCENARIO PRESET</span>
                    <span className="bg-[#001736] text-[10px] text-white px-2 py-0.5 rounded-full">Scenario affects LTV recommendation</span>
                  </div>
                </div>
                <div className="flex p-1 bg-[#e0e3e6] rounded-lg gap-1">
                  {SCENARIOS.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedScenario(s)}
                      className={`flex-1 py-2 text-xs font-bold rounded transition-all ${
                        selectedScenario === s
                          ? 'bg-white text-[#001736] shadow-sm'
                          : 'text-[#43474f] hover:bg-white/50'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => navigate('report')}
                className="ledger-gradient w-full py-6 rounded-xl text-white font-black text-xl tracking-widest uppercase shadow-2xl hover:scale-[1.01] transition-transform flex items-center justify-center gap-4"
                style={{boxShadow:'0 8px 32px rgba(0,23,54,0.3)'}}
              >
                Generate Underwriting Report <span className="material-symbols-outlined">analytics</span>
              </button>
            </div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="col-span-4 space-y-8">
            {/* Validation */}
            <section className="bg-white rounded-xl shadow-sm border border-[#c4c6d0]/10 overflow-hidden">
              <div className="bg-[#002b5b] p-4 text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">shield</span>
                <h2 className="text-xs font-bold tracking-widest uppercase">Real-time Validation</h2>
                <span className="ml-auto bg-[#ba1a1a] text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">2 Flags | 1 Critical</span>
              </div>
              <div className="p-6 space-y-4">
                {[
                  { label: 'Area Validation', ok: true, msg: '✓ Verified' },
                  { label: 'Age Consistency', ok: true, msg: '✓ Consistent' },
                ].map((v) => (
                  <div key={v.label} className="flex items-center justify-between p-3 bg-[#f2f4f7] rounded-lg">
                    <span className="text-sm font-medium">{v.label}</span>
                    <span className="text-[#005312] flex items-center gap-1 font-bold text-sm">{v.msg}</span>
                  </div>
                ))}
                <div className="p-3 bg-[#ffdad6]/20 border border-[#ffdad6]/50 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-[#ba1a1a]">Title Alert</span>
                    <span className="material-symbols-outlined text-[#ba1a1a]">warning</span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="material-symbols-outlined text-xs text-[#ba1a1a]">history_edu</span>
                    <span className="text-[10px] font-bold text-[#ba1a1a] uppercase tracking-widest">Underwriter Review Required</span>
                  </div>
                  <p className="text-xs text-[#ba1a1a] font-medium leading-relaxed">Leasehold &lt;30yrs remaining detected in registered document.</p>
                </div>
              </div>
            </section>

            {/* Property Image */}
            <div className="relative group">
              <img
                className="w-full h-80 object-cover rounded-xl shadow-xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxtN2IWElORzuB43C8_rOhfZq1up9gezxVCAKClSz48a2X24fqEbPKfAD9FZhfRGVWctdb8LlO7UdKiuPkwOZJUfN-TXo3LVd5gXqZHzJ-p-dKORMEE9W05PSFSwKR0kDKH31FHcBuWdvW4wUBdH2hIGT5l0sNcPvfirklgZwXNQWjPNvQ7DCgevMPLFCh4S7BHcywV3GasnZ02Se_MkRZ9aAs3PXjmJKNRx6Yu7foyan5w_40t7xTnDw0tb1iSOADA4mbNQSx6Q0"
                alt="property"
              />
              <div className="absolute inset-0 ledger-gradient opacity-20 rounded-xl"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 glass-panel rounded-b-xl border-t border-white/20">
                <p className="text-[10px] font-black tracking-[0.2em] text-[#43474f] uppercase mb-1">Estimated Market Value</p>
                <h3 className="text-4xl font-black text-[#001736] -tracking-widest">₹ 1.84 Cr</h3>
              </div>
            </div>

            {/* Location Velocity */}
            <section className="bg-white rounded-xl p-6 shadow-sm border border-[#c4c6d0]/10">
              <h2 className="text-[10px] font-bold tracking-widest text-[#43474f] uppercase mb-4">Location Velocity</h2>
              <div className="h-16 flex items-end gap-1 mb-2">
                {[40, 55, 45, 65, 75, 90].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-sm transition-all ${i === 5 ? 'bg-[#003408]' : 'bg-[#eceef1]'}`}
                    style={{ height: `${h}%` }}
                  ></div>
                ))}
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold text-[#43474f]">
                <span>OCT 2023</span>
                <span className="text-[#005312]">TRENDING +12.4%</span>
                <span>PRESENT</span>
              </div>
            </section>
          </div>
        </div>

        {/* Comparables Footer */}
        <footer className="mt-12 bg-white rounded-xl p-6 border-l-4 border-[#001736] shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#001736]">distance</span>
                <span className="text-xs font-black tracking-widest text-[#001736] uppercase">Nearby Reference Points</span>
              </div>
              <div className="h-8 w-px bg-[#c4c6d0]/30 hidden md:block"></div>
              <div className="flex gap-8 overflow-x-auto">
                {[
                  { price: '2BHK @ ₹1.15Cr', meta: '450m • Registered July \'23' },
                  { price: '3BHK @ ₹1.62Cr', meta: '800m • Listing proxy' },
                  { price: 'Plot-Area @ ₹95k/sqyd', meta: '1.2km • Transaction proxy' },
                ].map((c) => (
                  <div key={c.price} className="flex flex-col">
                    <span className="text-xs font-bold text-[#191c1e]">{c.price}</span>
                    <span className="text-[10px] text-[#43474f]">{c.meta}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-[10px] text-[#43474f]/60 italic max-w-xs text-right leading-tight">
              *Reference points derived from public listing proxies and local registry scrapers.
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
