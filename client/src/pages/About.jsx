
import { ArrowUpRight, Sparkles, Palette, Layers3, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  const values = [
    {
      icon: <Palette size={25} />,
      title: "Creative Freedom",
      description:
        "Every idea deserves room to grow. We make customization simple and creative.",
      color: "text-orange-400",
      glow: "bg-orange-500/20",
    },
    {
      icon: <Layers3 size={25} />,
      title: "Quality in Every Layer",
      description:
        "We focus on thoughtful details and quality printing that brings designs to life.",
      color: "text-cyan-300",
      glow: "bg-cyan-500/20",
    },
    {
      icon: <Target size={25} />,
      title: "Made Around You",
      description:
        "Your vision guides every project, from the first idea to the final print.",
      color: "text-purple-300",
      glow: "bg-purple-500/20",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b09] text-white">

      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[150px]" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-purple-600/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-12 lg:px-8">

        {/* Hero frame */}
        <section className="relative overflow-hidden rounded-[32px] border border-white/20 bg-[#050706] p-3 shadow-2xl">

          <div className="relative flex min-h-[480px] flex-col items-center justify-center overflow-hidden rounded-[22px] bg-black px-5 py-20 text-center sm:min-h-[540px]">

            {/* Dimensional color ribbons */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">

              <div
                className="absolute -left-[15%] top-[32%] h-32 w-[130%] rotate-[5deg] opacity-90 blur-[35px] sm:h-44 sm:blur-[55px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, #159d79 12%, #d5c47c 30%, #287cbb 53%, #7035a5 75%, #e24c3d 100%)",
                }}
              />

              <div
                className="absolute -left-[15%] top-[52%] h-32 w-[130%] -rotate-[5deg] opacity-80 blur-[40px] sm:h-48 sm:blur-[60px]"
                style={{
                  background:
                    "linear-gradient(90deg, #bd743c 5%, #a5a36d 25%, #4b8b77 42%, #6256a5 65%, #8c397f 85%, #9e3938 100%)",
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/70" />

              <div className="absolute inset-0 bg-black/10" />
            </div>

            {/* Hero content */}
            <div className="relative z-10">
              <div className="mb-9 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.45em] text-gray-200 sm:text-xs">
                <Sparkles size={14} className="text-orange-400" />
                BEHIND THE CREATION
              </div>

              <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                WE MAKE
                <span className="mt-2 block bg-gradient-to-r from-orange-400 via-[#ff6538] to-orange-500 bg-clip-text text-transparent">
                  IDEAS REAL.
                </span>
              </h1>

              <p className="mt-8 text-xs font-medium tracking-[0.25em] text-gray-200 sm:text-sm sm:tracking-[0.4em]">
                YOUR VISION · OUR CRAFT
              </p>
            </div>

            {/* Frame detail */}
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[9px] tracking-[0.25em] text-white/40 sm:bottom-7 sm:left-9 sm:right-9">
              <span>DIGITAL HEROES</span>
              <span>PRINT · CREATE · DELIVER</span>
            </div>

          </div>
        </section>

        {/* Our story */}
        <section className="grid gap-12 py-28 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.35em] text-orange-400">
              OUR STORY
            </p>

            <h2 className="max-w-xl text-4xl font-black leading-tight sm:text-5xl">
              More than printing.
              <span className="block text-gray-500">
                It's about bringing ideas to life.
              </span>
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-gray-400 sm:text-base">
            <p>
              At Digital Heroes, we believe every great creation starts with
              an idea. A brand, a design, a personal expression — every idea
              deserves to be seen.
            </p>

            <p>
              Our platform brings customization and printing together,
              helping you turn your concepts into physical creations with
              a simple and creative experience.
            </p>

            <p className="font-medium text-white">
              You imagine it. We help bring it to life.
            </p>
          </div>

        </section>

        {/* Values */}
        <section className="py-12">

          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-bold tracking-[0.35em] text-orange-400">
              WHAT DRIVES US
            </p>

            <h2 className="text-3xl font-black sm:text-5xl">
              Built around creativity<span className="text-orange-400">.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500">
              Our approach is simple: make customization more accessible,
              more personal and more exciting.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {values.map((value, index) => (
              <div
                key={value.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111512] p-8 transition duration-500 hover:-translate-y-2 hover:border-white/20"
              >
                <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full ${value.glow} blur-[65px] transition group-hover:scale-150`} />

                <div className={`relative mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 ${value.color}`}>
                  {value.icon}
                </div>

                <p className="relative mb-4 text-[10px] font-bold tracking-[0.3em] text-gray-600">
                  0{index + 1} / OUR VALUES
                </p>

                <h3 className="relative text-xl font-bold">
                  {value.title}
                </h3>

                <p className="relative mt-4 text-sm leading-7 text-gray-400">
                  {value.description}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* CTA */}
        <section className="relative mt-24 overflow-hidden rounded-[32px] border border-white/10 bg-[#111512] px-6 py-20 text-center sm:px-12">

          <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full bg-emerald-500/20 blur-[110px]" />
          <div className="pointer-events-none absolute -right-20 -bottom-32 h-72 w-72 rounded-full bg-orange-500/20 blur-[110px]" />

          <div className="relative">
            <Sparkles className="mx-auto mb-7 text-orange-400" size={32} />

            <h2 className="text-3xl font-black sm:text-5xl">
              Have an idea?
              <span className="block text-orange-400">Let's create it.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-400">
              Start with your vision. We'll help you turn it into something
              real.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#FF642F] px-7 py-4 text-sm font-bold transition hover:-translate-y-1 hover:bg-orange-400 hover:shadow-xl hover:shadow-orange-500/20"
            >
              Start a Project <ArrowUpRight size={18} />
            </button>
          </div>
        </section>

      </div>
    </main>
  );
}

export default About;
