
function PageBackground({ children }) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#101411] text-[#F5F5F0]">

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#F5A623]/20 blur-[130px]" />

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#7145E8]/20 blur-[130px]" />

        <div
          className="absolute -left-[15%] top-[22%] h-64 w-[130%] rotate-[-10deg] rounded-[50%] opacity-70 blur-[55px]"
          style={{
            background:
              "linear-gradient(90deg, #12C7A4, #F3E8B9, #7145E8, #FF693F)",
          }}
        />

        <div
          className="absolute -left-[15%] top-[42%] h-52 w-[130%] rotate-[8deg] rounded-[50%] opacity-60 blur-[60px]"
          style={{
            background:
              "linear-gradient(90deg, #F5A623, #00B99B, #A34EFF, #F25B30)",
          }}
        />

        {/* Dark overlay keeps the background subtle */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#101411]/45 via-[#101411]/35 to-[#101411]/90" />
      </div>

      {/* Page content */}
      <main className="relative z-10 mx-auto w-full max-w-7xl px-5 py-12 md:py-16">
        <div className="rounded-[28px] border border-white/15 bg-[#080B09]/75 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

export default PageBackground;
