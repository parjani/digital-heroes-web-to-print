
import { Sparkles } from "lucide-react";

function AuthLayout({
    children,
    subtitle,
    title = "Welcome Back",
    eyebrow = "DIGITAL HEROES ACCOUNT",
}) {
    return (
        <div className="relative min-h-screen overflow-hidden bg-black text-white">

            {/* Holographic Background */}

            {/* Premium Holographic Background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">

                {/* Top flowing ribbon */}
                <div
                    className="absolute -left-[15%] top-[5%] h-[260px] w-[130%] rotate-[-14deg] rounded-[50%] opacity-45 blur-[28px]"
                    style={{
                        background:
                            "linear-gradient(90deg, #d9a441, #d9d9a0, #159c83, #263d91, #914b9e, #e87942, #d9a441)",
                    }}
                />

                {/* Inner dark wave */}
                <div className="absolute -left-[10%] top-[12%] h-[220px] w-[125%] rotate-[-14deg] rounded-[50%] bg-black/90 blur-[22px]" />

                {/* Bottom flowing ribbon */}
                <div
                    className="absolute -right-[20%] bottom-[5%] h-[200px] w-[115%] rotate-[-17deg] rounded-[50%] opacity-40 blur-[30px]"
                    style={{
                        background:
                            "linear-gradient(90deg, #1b947d, #d6b65c, #e87842, #8c429c, #315b9c, #1b947d)",
                    }}
                />

                {/* Soft colour reflections */}
                <div
                    className="absolute left-[5%] bottom-[12%] h-[220px] w-[320px] rounded-full opacity-20 blur-[90px]"
                    style={{
                        background: "#159c83",
                    }}
                />

                <div
                    className="absolute right-[5%] top-[15%] h-[220px] w-[320px] rounded-full opacity-20 blur-[90px]"
                    style={{
                        background: "#d97942",
                    }}
                />

                {/* Overall subtle dark finish */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/40" />

            </div>


            {/* Main Content */}
            <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-12 lg:px-12">

                <div className="grid w-full items-center gap-14 lg:grid-cols-2">

                    {/* Left Branding */}
                    <div className="hidden lg:block">

                        <div className="mb-12 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF642F] text-black">
                                <Sparkles size={23} />
                            </div>

                            <span className="text-xl font-black tracking-tight">
                                DIGITAL<span className="text-[#FF642F]">HEROES</span>
                            </span>
                        </div>

                        <p className="mb-5 text-xs font-bold tracking-[0.35em] text-[#FF642F]">
                            PRINT · CREATE · DELIVER
                        </p>

                        <h1 className="max-w-xl text-5xl font-black uppercase leading-[1.05] tracking-tight xl:text-7xl">
                            Bring Your
                            <br />
                            Creative Ideas
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-yellow-200 to-emerald-300">
                                To Life.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-md text-sm leading-7 text-gray-400">
                            Create custom prints, design your artwork, and turn
                            your ideas into something extraordinary.
                        </p>

                        <div className="mt-10 flex items-center gap-3">
                            <div className="h-[2px] w-12 bg-[#FF642F]" />
                            <span className="text-[10px] tracking-[0.3em] text-gray-500">
                                YOUR IDEAS. OUR CRAFT.
                            </span>
                        </div>

                    </div>

                    {/* Right Authentication */}
                    <div className="w-full max-w-md justify-self-center lg:justify-self-end">

                        {/* Mobile Branding */}
                        <div className="mb-8 text-center lg:hidden">
                            <div className="mb-4 flex items-center justify-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF642F] text-black">
                                    <Sparkles size={23} />
                                </div>

                                <span className="text-xl font-black">
                                    DIGITAL<span className="text-[#FF642F]">HEROES</span>
                                </span>
                            </div>

                            <p className="text-xs tracking-widest text-gray-400">
                                PRINT · CREATE · DELIVER
                            </p>
                        </div>

                        <div className="rounded-3xl border border-white/15 bg-[#080A09]/90 p-7 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-9">

                            <div className="mb-8">
                                <p className="mb-3 text-xs font-bold tracking-[0.25em] text-[#FF642F]">
                                    {eyebrow}
                                </p>

                                <h2 className="text-3xl font-bold tracking-tight">
                                    {title}
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-gray-400">
                                    {subtitle}
                                </p>
                            </div>

                            {children}

                        </div>

                        <p className="mt-6 text-center text-[10px] tracking-wider text-gray-500">
                            © {new Date().getFullYear()} DIGITAL HEROES
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default AuthLayout;
