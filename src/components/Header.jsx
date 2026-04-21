import React from 'react'

export default function Header({ activePage, navigate }) {
  const navLink = (page, label) => {
    const isActive = activePage === page

    return (
      <button
        key={page}
        onClick={() => navigate(page)}
        className={`text-sm font-semibold uppercase tracking-tight px-2 py-1 transition-all duration-200 ${
          isActive
            ? 'text-[#001736] font-extrabold border-b-2 border-[#001736]'
            : 'text-slate-500 hover:text-[#001736]'
        }`}
      >
        {label}
      </button>
    )
  }

  const NAV_ITEMS = [
    { page: 'home', label: 'Home' },
    { page: 'dashboard', label: 'Dashboard' },
    { page: 'report', label: 'Valuation Report' }
  ]

  return (
    <header className="w-full sticky top-0 z-[100] bg-white/90 backdrop-blur-md border-b border-[#eceef1] shadow-sm">
      <nav className="flex justify-between items-center h-16 px-8 max-w-screen-2xl mx-auto">

        {/* LEFT */}
        <div className="flex items-center gap-8">
          <div
            className="text-xl font-black tracking-tighter text-[#001736] cursor-pointer"
            onClick={() => navigate('home')}
          >
            CollateralIQ
          </div>

          <div className="hidden md:flex gap-6 items-center">
            {NAV_ITEMS.map(item => navLink(item.page, item.label))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* SEARCH */}
          <div className="hidden sm:flex items-center bg-[#eceef1] rounded-lg px-3 py-1.5 gap-2 border border-[#c4c6d0]/10">
            <span className="material-symbols-outlined text-[#43474f] text-lg">
              search
            </span>
            <input
              className="bg-transparent border-none outline-none text-xs w-40 text-[#191c1e] placeholder-[#43474f]"
              placeholder="Search portfolio..."
              type="text"
            />
          </div>

          {/* CTA */}
          <button
            onClick={() => navigate('dashboard')}
            className="bg-[#001736] text-white px-4 py-2 rounded-lg text-xs font-bold tracking-wide shadow-md hover:opacity-90 transition-all"
          >
            Access Ledger
          </button>
        </div>

      </nav>
    </header>
  )
}