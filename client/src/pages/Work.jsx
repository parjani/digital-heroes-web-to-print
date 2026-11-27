
import { useState } from "react";
import {
    ArrowUpRight,
    Sparkles,
    Layers3,
    Palette,
    Printer,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// Sample gallery images
import stickersImage from "../assets/images/work/labels-stickers.png";
import raceImage from "../assets/images/work/race-event-numbers.png";
import mtbImage from "../assets/images/work/mtb-boards.png";
import stampsImage from "../assets/images/work/stamps.png";
import trophiesImage from "../assets/images/work/trophies.png";
import laserImage from "../assets/images/work/laser-cut-work.png";

const projects = [
    {
        number: "01",
        category: "Labels & Stickers",
        title: "Trail Ready Stickers",
        description: "Premium vinyl stickers for brands, products and creative ideas.",
        image: stickersImage,
    },
    {
        number: "02",
        category: "Race & Event Numbers",
        title: "City Run Bib Numbers",
        description: "Custom race numbers designed for sporting events and competitions.",
        image: raceImage,
    },
    {
        number: "03",
        category: "MTB Boards",
        title: "MTB Race Boards",
        description: "Durable and weather-resistant number boards for mountain biking.",
        image: mtbImage,
    },
    {
        number: "04",
        category: "Stamps",
        title: "Custom Approval Stamps",
        description: "Personalised stamps for businesses, offices and everyday use.",
        image: stampsImage,
    },
    {
        number: "05",
        category: "Trophies",
        title: "Championship Trophies",
        description: "Custom-designed awards to celebrate special achievements.",
        image: trophiesImage,
    },
    {
        number: "06",
        category: "Laser-Cut Work",
        title: "Custom Wooden Sign",
        description: "Precision laser-cut designs for signs, displays and decoration.",
        image: laserImage,
    },
];

const categories = [
    "All",
    "Labels & Stickers",
    "Race & Event Numbers",
    "MTB Boards",
    "Stamps",
    "Trophies",
    "Laser-Cut Work",
];

function Work() {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter(
                (project) => project.category === activeCategory
            );

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#080b0a] text-white">

            {/* Background effects */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[130px]" />
                <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />
                <div className="absolute left-1/2 top-[700px] h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-20 lg:px-8">

                {/* Hero */}
                <section className="relative py-16 text-center lg:py-24">

                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/5 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-orange-300">
                        <Sparkles size={14} />
                        SAMPLE WORK GALLERY
                    </div>

                    <h1 className="mx-auto max-w-5xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
                        Real Ideas.
                        <span className="block bg-gradient-to-r from-orange-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
                            Creative Impact.
                        </span>
                    </h1>

                    <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                        Explore our sample print concepts across all six product
                        divisions. Discover what's possible when creativity meets
                        precision.
                    </p>

                    <button
                        onClick={() => navigate("/")}
                        className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#FF642F] px-7 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:bg-orange-400 hover:shadow-xl hover:shadow-orange-500/20"
                    >
                        Create Something <ArrowUpRight size={18} />
                    </button>

                    {/* Dimensional visual */}
                    <div className="relative mx-auto mt-20 flex h-64 max-w-3xl items-center justify-center sm:h-80">

                        <div className="absolute h-52 w-52 rounded-full bg-gradient-to-br from-orange-500 via-pink-500 to-violet-600 opacity-70 blur-[65px] sm:h-72 sm:w-72" />

                        <div className="absolute h-44 w-44 rotate-12 rounded-[40px] border border-white/20 bg-gradient-to-br from-white/20 to-white/[0.02] shadow-2xl shadow-purple-500/20 backdrop-blur-xl sm:h-60 sm:w-60" />

                        <div className="absolute h-36 w-36 -rotate-12 rounded-[35px] border border-orange-200/30 bg-gradient-to-br from-orange-400/50 via-pink-500/30 to-purple-600/50 shadow-2xl backdrop-blur-xl sm:h-48 sm:w-48" />

                        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/30 bg-black/30 shadow-2xl backdrop-blur-xl sm:h-32 sm:w-32">
                            <Sparkles size={55} className="text-orange-300" />
                        </div>

                        <div className="absolute left-[12%] top-10 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                            <Palette className="text-pink-300" size={25} />
                        </div>

                        <div className="absolute bottom-8 right-[12%] rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                            <Printer className="text-cyan-300" size={25} />
                        </div>
                    </div>
                </section>

                {/* Gallery */}
                <section className="pt-12">

                    <div className="mb-10">
                        <p className="mb-3 text-xs font-bold tracking-[0.3em] text-orange-400">
                            EXPLORE OUR COLLECTION
                        </p>

                        <h2 className="text-3xl font-bold sm:text-5xl">
                            Our Work Gallery<span className="text-orange-400">.</span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400">
                            Browse creative concepts from our different printing
                            divisions and find inspiration for your next project.
                        </p>
                    </div>

                    {/* Category filters */}
                    <div className="mb-10 flex gap-3 overflow-x-auto pb-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`shrink-0 rounded-full border px-5 py-3 text-xs font-semibold transition duration-300 ${activeCategory === category
                                        ? "border-[#FF642F] bg-[#FF642F] text-white shadow-lg shadow-orange-500/20"
                                        : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-orange-400/50 hover:text-white"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Project cards */}
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {filteredProjects.map((project) => (
                            <article
                                key={project.number}
                                className="group overflow-hidden rounded-[24px] border border-white/10 bg-[#111613] transition duration-500 hover:-translate-y-2 hover:border-orange-400/40 hover:shadow-xl hover:shadow-orange-500/10"
                            >
                                {/* Project image */}
                                <div className="relative h-60 overflow-hidden sm:h-64">

                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                        loading="lazy"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                                    <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-bold backdrop-blur-xl">
                                        {project.number}
                                    </span>

                                    <span className="absolute bottom-4 left-4 rounded-full border border-orange-400/30 bg-black/60 px-3 py-2 text-[10px] font-semibold tracking-wider text-orange-300 backdrop-blur-xl">
                                        SAMPLE CONCEPT
                                    </span>
                                </div>

                                {/* Project details */}
                                <div className="p-6">

                                    <p className="text-[10px] font-bold tracking-[0.2em] text-orange-400">
                                        {project.category.toUpperCase()}
                                    </p>

                                    <h3 className="mt-3 text-xl font-bold tracking-tight">
                                        {project.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-gray-400">
                                        {project.description}
                                    </p>

                                    {/* <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                                        <span className="text-xs font-semibold text-gray-500">
                                            Digital Heroes
                                        </span>

                                        <span className="flex items-center gap-2 text-xs font-bold text-orange-400 transition group-hover:gap-3">
                                            Sample Project
                                            <ArrowUpRight size={15} />
                                        </span>
                                    </div> */}

                                </div>
                            </article>
                        ))}

                    </div>

                    <p className="mt-8 text-center text-xs text-gray-500">
                        These gallery visuals are illustrative sample concepts created
                        for demonstration purposes.
                    </p>
                </section>

                {/* Bottom CTA */}
                <section className="relative mt-24 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#191b18] to-[#101311] px-6 py-16 text-center sm:px-12">

                    <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-orange-500/20 blur-[100px]" />

                    <Layers3 className="relative mx-auto mb-6 text-orange-400" size={35} />

                    <h2 className="relative text-3xl font-black sm:text-5xl">
                        Your idea deserves
                        <span className="block text-orange-400">to become real.</span>
                    </h2>

                    <p className="relative mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
                        Have something in mind? Let's turn your vision into a custom
                        printed creation.
                    </p>

                    <button
                        onClick={() => navigate("/")}
                        className="relative mt-8 inline-flex items-center gap-3 rounded-full bg-[#FF642F] px-7 py-4 text-sm font-bold transition hover:-translate-y-1 hover:bg-orange-400"
                    >
                        Start Your Project <ArrowUpRight size={18} />
                    </button>
                </section>

            </div>
        </main>
    );
}

export default Work;
