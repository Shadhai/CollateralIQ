import React, { useState } from 'react'

export default function ReportPage({ navigate }) {
  const [scenario, setScenario] = useState('Base Case')
  const [toastVisible, setToastVisible] = useState(false)

  const showToast = () => {
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)
  }

  return (
    <div className="flex min-h-screen bg-[#f7f9fc]">
      {/* ── SIDEBAR ── */}
      <aside className="hidden lg:flex flex-col h-screen w-64 fixed left-0 top-16 pt-8 px-4 bg-slate-50 border-r border-[#eceef1]/50 z-40">
        <div className="mb-8 px-2">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-6 h-6 bg-[#001736] rounded shadow-sm flex items-center justify-center">
              <span className="material-symbols-outlined text-white" style={{fontSize:'16px'}}>architecture</span>
            </div>
            <span className="text-lg font-black text-[#001736] uppercase tracking-tight">Valuation Engine</span>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold px-1">Institutional Grade</p>
        </div>
        <button className="mb-8 w-full py-3 ink-gradient text-white rounded-xl shadow-lg flex items-center justify-center gap-2 font-bold text-sm tracking-wide hover:opacity-90 transition-opacity">
          <span className="material-symbols-outlined">add_box</span> NEW REQUEST
        </button>
        <nav className="flex-1 space-y-1">
          <button
            onClick={() => navigate('dashboard')}
            className="w-full text-left flex items-center gap-3 px-3 py-3 text-slate-500 font-bold uppercase tracking-widest text-xs hover:pl-5 transition-all duration-300"
          >
            <span className="material-symbols-outlined">analytics</span>DASHBOARD
          </button>
          <a className="flex items-center gap-3 px-3 py-3 bg-white text-[#001736] font-bold uppercase tracking-widest text-xs shadow-sm rounded-lg" href="#">
            <span className="material-symbols-outlined">folder_shared</span>REPORTS
          </a>
          <a className="flex items-center gap-3 px-3 py-3 text-slate-500 font-bold uppercase tracking-widest text-xs hover:pl-5 transition-all duration-300" href="#">
            <span className="material-symbols-outlined">history</span>HISTORY
          </a>
        </nav>
        <div className="mt-auto space-y-1">
          <a className="flex items-center gap-3 px-3 py-2 text-slate-500 text-xs font-bold uppercase tracking-widest" href="#">
            <span className="material-symbols-outlined">help_outline</span>SUPPORT
          </a>
          <a className="flex items-center gap-3 px-3 py-2 text-slate-500 text-xs font-bold uppercase tracking-widest" href="#">
            <span className="material-symbols-outlined">logout</span>LOGOUT
          </a>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="lg:ml-64 pt-8 px-8 pb-12 w-full">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[#43474f] mb-2">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Report ID: CIQ-99283-A</span>
                <span className="w-1 h-1 bg-[#c4c6d0] rounded-full"></span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#003408]">Verified 14 Nov 2023</span>
                <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[9px] font-black rounded border border-blue-100 flex items-center gap-1">
                  <span className="material-symbols-outlined" style={{fontSize:'10px'}}>verified_user</span>
                  RBI LTV COMPLIANT
                </span>
              </div>
              <h1 className="text-4xl font-black text-[#001736] tracking-tighter mb-1">Valuation &amp; Liquidity Report</h1>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <p className="text-[#4c616c] font-medium italic">Skyline Residency, Wing B, Worli, Mumbai</p>
                  <span className="flex items-center gap-1 px-2 py-0.5 bg-[#e6e8eb] rounded text-[10px] font-bold text-[#001736]">
                    <span className="material-symbols-outlined text-xs">location_city</span>
                    PRIME | 3m: ↑2.4% | 12m: ↑8.1%
                  </span>
                </div>
                <p className="text-[9px] text-slate-400 font-medium">* Price trends derived from aggregated registry data and micro-market absorption rates.</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 items-end">
              {/* Scenario Toggle */}
              <div className="flex bg-[#eceef1] rounded-xl p-1 gap-1">
                {['Stress (-15%)', 'Base Case', 'Bull (+10%)'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setScenario(s)}
                    className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-colors ${
                      scenario === s ? 'bg-[#001736] text-white shadow-sm' : 'text-[#4c616c] hover:bg-white/50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {/* Actions */}
              <div className="flex gap-2">
                <button className="px-4 py-2 ghost-border rounded-xl text-[#4c616c] text-xs font-bold flex items-center gap-2 hover:bg-[#e6e8eb] transition-colors border border-[#c4c6d0]/15">
                  <span className="material-symbols-outlined text-sm">refresh</span> Recalculate
                </button>
                <button className="px-5 py-2 ink-gradient text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg hover:opacity-90 transition-opacity">
                  <span className="material-symbols-outlined text-sm">download</span> Export Report
                </button>
              </div>
            </div>
          </div>

          {/* ── BENTO GRID ── */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

            {/* Value Range */}
            <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-xl relative overflow-hidden group border border-[#e6e8eb]">
                <div className="absolute -top-4 -right-4 opacity-[0.03] scale-150 rotate-12 transition-transform group-hover:scale-175 duration-700">
                  <span className="material-symbols-outlined" style={{fontSize:'120px'}}>account_balance</span>
                </div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#43474f]">Market Value Range</label>
                    <span className="px-1.5 py-0.5 bg-[#ffdad6] text-[#ba1a1a] text-[8px] font-black rounded uppercase tracking-tighter">(Stress Adjusted)</span>
                  </div>
                  <div className="text-[9px] font-bold text-[#43474f] bg-[#eceef1] px-2 py-1 rounded">Max Exp: ₹1.05 Cr</div>
                </div>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-black text-[#001736] tracking-tighter">₹1.2 Cr</span>
                  <span className="text-xl text-slate-400 font-medium">to</span>
                  <span className="text-5xl font-black text-[#001736] tracking-tighter">₹1.4 Cr</span>
                </div>
                <div className="p-4 bg-[#f2f4f7] rounded-lg border-l-4 border-[#001736]/20">
                  <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#4c616c] mb-1 block">Distress Value (Stress: -22%)</label>
                  <div className="text-2xl font-bold text-[#4c616c]">₹95L – ₹1.1 Cr</div>
                </div>
              </div>

              {/* Confidence Score */}
              <div className="bg-white p-8 rounded-xl flex flex-col justify-between border border-[#e6e8eb]">
                <div>
                  <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#43474f] mb-4 block">Confidence Score</label>
                  <div className="flex items-center gap-4">
                    <div className="text-6xl font-black text-[#003408] tracking-tighter">0.85</div>
                    <div className="flex flex-col">
                      <span className="text-[#88d982] font-bold text-sm bg-[#003408] px-2 py-0.5 rounded">HIGH</span>
                      <span className="text-[#43474f] text-[11px] mt-1">Based on 142 local comps</span>
                    </div>
                  </div>
                </div>
                <div className="w-full bg-[#eceef1] mt-6 h-1.5 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-[#003408]"></div>
                </div>
              </div>
            </div>

            {/* Liquidity Index */}
            <div className="md:col-span-4 bg-[#e0e3e6] p-8 rounded-xl flex flex-col items-center justify-center text-center relative">
              <label className="absolute top-8 left-8 text-[10px] font-bold tracking-[0.15em] uppercase text-[#43474f]">Liquidity Index</label>
              <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-[#eceef1]" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12"></circle>
                  <circle className="text-[#001736]" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset="154.8" strokeWidth="12"></circle>
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-black text-[#001736]">72<span className="text-xl">/100</span></span>
                  <span className="text-[10px] font-bold text-[#4c616c] uppercase tracking-widest mt-1">Resale Potential</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl w-full border border-white/50">
                <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#43474f] mb-1 block">Est. Time to Liquidate</label>
                <div className="text-xl font-black text-[#001736]">45 – 120 Days</div>
              </div>
            </div>

            {/* Lending Guidance */}
            <div className="md:col-span-12 bg-white rounded-xl p-8 border border-[#e0e3e6] shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-[#001736] p-2 bg-[#d6e3ff] rounded-lg">gavel</span>
                <div>
                  <h3 className="text-lg font-black text-[#001736] tracking-tight uppercase">Institutional Lending Guidance</h3>
                  <p className="text-[10px] font-bold text-[#43474f] tracking-widest uppercase">Policy Engine v1.4 Output</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Risk */}
                <div className="md:col-span-3 flex flex-col">
                  <span className="text-[10px] font-black text-[#4c616c] tracking-widest uppercase mb-4">Risk Exposure</span>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-4xl font-black text-[#001736]">72<span className="text-lg">%</span></div>
                    <div className="h-10 w-px bg-[#e0e3e6]"></div>
                    <div>
                      <span className="text-[11px] font-bold text-[#191c1e] block">Recommended LTV Cap</span>
                      <span className="text-[10px] text-[#003408] font-bold uppercase">Conservative Buffer</span>
                    </div>
                  </div>
                  <div className="bg-[#f2f4f7] p-3 rounded-lg border border-[#eceef1]">
                    <div className="text-[10px] font-black text-[#001736] uppercase tracking-tight mb-2 flex items-center justify-between">
                      Rental Cross-Val
                      <span className="material-symbols-outlined text-xs text-[#003408]">verified</span>
                    </div>
                    <div className="text-sm font-bold text-[#191c1e] mb-1">₹1.35 Cr <span className="text-[10px] font-medium text-[#4c616c]">(GRM: 18.2x)</span></div>
                    <div className="text-[9px] text-[#43474f] leading-tight">Income vs Sales: <span className="text-[#003408] font-bold">+4.2%</span> Variance (Within Tolerance)</div>
                  </div>
                </div>

                {/* Exit Matrix */}
                <div className="md:col-span-6 flex flex-col">
                  <span className="text-[10px] font-black text-[#4c616c] tracking-widest uppercase mb-4">Exit Strategy Recommendation</span>
                  <div className="overflow-hidden border border-[#eceef1] rounded-lg">
                    <table className="w-full text-left text-[11px]">
                      <thead className="bg-[#eceef1] text-[#4c616c] font-bold uppercase tracking-tighter">
                        <tr>
                          <th className="px-3 py-2">Channel</th>
                          <th className="px-3 py-2">Liquidity</th>
                          <th className="px-3 py-2">Timeline</th>
                          <th className="px-3 py-2">Recovery</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#eceef1] text-[#191c1e]">
                        <tr>
                          <td className="px-3 py-2 font-bold text-[#001736]">Institutional Buyer</td>
                          <td className="px-3 py-2 text-[#4c616c]">Medium</td>
                          <td className="px-3 py-2">30–60d</td>
                          <td className="px-3 py-2 font-medium">92–95%</td>
                        </tr>
                        <tr className="ring-2 ring-[#001736] ring-inset bg-[#d6e3ff]/30">
                          <td className="px-3 py-2 font-bold text-[#001736] flex items-center gap-1">
                            Retail Listing <span className="material-symbols-outlined text-[12px] text-amber-500" style={{fontVariationSettings:"'FILL' 1"}}>star</span>
                          </td>
                          <td className="px-3 py-2 text-[#4c616c]">High</td>
                          <td className="px-3 py-2">45–90d</td>
                          <td className="px-3 py-2 font-bold">96–100%</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-2 font-bold text-[#001736]">Auction</td>
                          <td className="px-3 py-2 text-[#4c616c]">Low</td>
                          <td className="px-3 py-2">90–180d</td>
                          <td className="px-3 py-2 font-medium">70–80%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Legal */}
                <div className="md:col-span-3 flex flex-col">
                  <span className="text-[10px] font-black text-[#4c616c] tracking-widest uppercase mb-4">Legal Complexity</span>
                  <div className="space-y-4">
                    {[
                      { label: 'Title Clarity', val: 15, max: 40 },
                      { label: 'Encumbrance Risk', val: 5, max: 30 },
                      { label: 'Regulatory Compliance', val: 4, max: 30 },
                    ].map((l) => (
                      <div key={l.label}>
                        <div className="flex justify-between text-[10px] font-bold mb-1">
                          <span className="text-[#43474f]">{l.label}</span>
                          <span className="text-[#003408] font-black">{l.val} / {l.max}</span>
                        </div>
                        <div className="w-full bg-[#eceef1] h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[#003408] h-full" style={{ width: `${(l.val / l.max) * 100}%` }}></div>
                        </div>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-[#eceef1] mt-2">
                      <div className="text-[11px] font-bold text-[#001736]">Aggregate Score: 24/100</div>
                      <div className="text-[9px] font-bold text-[#003408] uppercase tracking-tight">Clear Title Stream Identified</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Intelligence: Drivers + Flags */}
            <div className="md:col-span-7 bg-white rounded-xl overflow-hidden shadow-sm border border-[#e0e3e6]">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-8 border-r border-[#eceef1]">
                  <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#003408] mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">trending_up</span> Key Drivers
                  </h3>
                  <ul className="space-y-4">
                    {[
                      { title: 'Proximity to Metro', desc: 'Under 400m from Worli Metro Stn (Phase II).' },
                      { title: 'High Rental Yield', desc: 'Current yields at 4.2% vs area avg 3.5%.' },
                      { title: 'Grade A Developer', desc: 'Maintained by Horizon Group; premium upkeep.' },
                    ].map((d) => (
                      <li key={d.title} className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-[#88d982] mt-0.5 text-lg" style={{fontVariationSettings:"'FILL' 1"}}>check_circle</span>
                        <div>
                          <div className="text-sm font-bold text-[#001736]">{d.title}</div>
                          <p className="text-xs text-[#43474f] leading-relaxed">{d.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-8 bg-[#f2f4f7]">
                  <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#ba1a1a] mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">warning</span> Risk Flags
                  </h3>
                  <ul className="space-y-4">
                    {[
                      { title: 'Short Leasehold', desc: 'Remaining lease term is under 30 years.' },
                      { title: 'Oversupply Zone', desc: '3 large projects nearing completion in 1km radius.' },
                    ].map((r) => (
                      <li key={r.title} className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-[#ba1a1a] mt-0.5 text-lg" style={{fontVariationSettings:"'FILL' 1"}}>error</span>
                        <div>
                          <div className="text-sm font-bold text-[#001736]">{r.title}</div>
                          <p className="text-xs text-[#43474f] leading-relaxed">{r.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Machine Readout */}
            <div className="md:col-span-5 bg-[#2d3133] rounded-xl p-8 overflow-hidden flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#a9c7ff]">Extended Machine Readout</label>
                <div className="flex gap-1.5">
                  {['bg-slate-600', 'bg-slate-600', 'bg-slate-600'].map((c, i) => (
                    <div key={i} className={`w-2 h-2 rounded-full ${c}`}></div>
                  ))}
                </div>
              </div>
              <pre className="flex-1 font-mono text-[9px] leading-relaxed text-[#eff1f4]/70 overflow-x-auto">
{`{
  "valuation_id": "VAL_MUM_29301",
  "engine_v": "4.2.1-lts",
  "model_lineage": {
    "primary": "Hedonic Regression v2.1",
    "secondary": "Survival Analysis v1.4",
    "last_trained": "2024-11-15"
  },
  "confidence_metrics": {
    "score": 0.852,
    "comp_density": "high"
  },
  "ltv_guidance": {
    "recommended_cap": 0.72,
    "stress_case_val": 1.02e7,
    "regulatory_compliance": "RBI_LTV_A1"
  }
}`}
              </pre>
              <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-[9px] font-bold text-[#a9c7ff] uppercase tracking-tighter">Status: Synchronized</span>
                <button onClick={showToast} className="text-[#a9c7ff] hover:text-white flex items-center gap-1 transition-colors">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Copy JSON</span>
                  <span className="material-symbols-outlined text-xs">content_copy</span>
                </button>
              </div>
            </div>

            {/* Market Context Chart */}
            <div className="md:col-span-12 mt-4">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-[#001736] tracking-tight">Market Context Snapshot</h2>
                  <p className="text-[10px] text-[#43474f] font-bold uppercase mt-1">Expected Transaction Zone Highlighted</p>
                </div>
                <div className="flex items-center gap-6">
                  {[
                    { color: 'bg-[#001736]', label: 'Asset Value' },
                    { color: 'bg-[#001736]/20 h-1.5 w-3 rounded-sm', label: 'Confidence Corridor' },
                    { color: 'bg-[#e0e3e6]', label: 'Market Average' },
                  ].map((l) => (
                    <div key={l.label} className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${l.color}`}></div>
                      <span className="text-xs font-bold text-[#4c616c]">{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="h-56 w-full bg-[#eceef1] rounded-xl flex items-end p-1 gap-1 overflow-hidden relative">
                <div className="absolute inset-x-0 bottom-[40%] h-[35%] confidence-corridor pointer-events-none z-10 border-y border-[#001736]/5">
                  <div className="absolute right-4 top-1 text-[9px] font-black text-[#001736]/40 uppercase tracking-widest">Confidence Corridor</div>
                </div>
                <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-40">
                  {[0,1,2].map((i) => <div key={i} className="border-t border-[#c4c6d0] w-full"></div>)}
                </div>
                {[
                  { h: '40%', primary: false }, { h: '45%', primary: false }, { h: '42%', primary: false },
                  { h: '60%', primary: true }, { h: '65%', primary: true }, { h: '72%', primary: true },
                  { h: '85%', primary: true, peak: true }, { h: '80%', primary: true },
                  { h: '55%', primary: false }, { h: '58%', primary: false }, { h: '52%', primary: false }, { h: '48%', primary: false },
                ].map((bar, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-sm relative z-20 ${bar.primary ? 'bg-[#001736]' : 'bg-[#e0e3e6]'}`}
                    style={{ height: bar.h }}
                  >
                    {bar.peak && (
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#001736] text-white text-[10px] px-2 py-1 rounded shadow-xl whitespace-nowrap">
                        Report Peak: ₹1.4 Cr
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-4">
                <p className="text-[10px] text-[#4c616c] font-bold tracking-tight bg-[#f2f4f7] p-3 rounded-lg border border-[#eceef1]/50">
                  <span className="material-symbols-outlined text-xs mr-1">info</span>
                  Confidence Corridor represents 80% probability range based on 142 comparable assets in this micro-market.
                </p>
                <p className="text-[10px] text-[#43474f] font-medium italic border-t border-[#eceef1] pt-4">
                  * Methodology aligned with IVS principles. RBI LTV Compliant (Cap: 72%) | NHB Guidelines Aligned | SARFAESI Ready. Generated via AVM Engine v4.2.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t py-4 px-8 flex justify-around items-center shadow-md z-50">
        <span className="material-symbols-outlined text-[#001736]" style={{fontVariationSettings:"'FILL' 1"}}>analytics</span>
        <span className="material-symbols-outlined text-slate-400">folder_shared</span>
        <span className="material-symbols-outlined text-slate-400">history</span>
      </footer>

      {/* Copy Toast */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl text-sm font-bold flex items-center gap-2 z-[100] transition-opacity duration-300 ${
          toastVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <span className="material-symbols-outlined text-green-400">check_circle</span>
        ✓ Copied to clipboard – Ready for LOS integration
      </div>
    </div>
  )
}
