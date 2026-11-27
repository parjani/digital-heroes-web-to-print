
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  Layers,
  Flag,
  Mountain,
  Stamp,
  Trophy,
  Scissors,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const productIcons = {
  "labels-stickers": Layers,
  "race-event-numbers": Flag,
  "mtb-boards": Mountain,
  stamps: Stamp,
  trophies: Trophy,
  "laser-cut-work": Scissors,
};

const productColors = {
  "labels-stickers": "#F5A45B",
  "race-event-numbers": "#65D6BE",
  "mtb-boards": "#B69AFF",
  stamps: "#FF866C",
  trophies: "#F4CE75",
  "laser-cut-work": "#76B8F5",
};

function Products({ products, loading, error, onSelectProduct }) {
  const navigate = useNavigate();

  const handleProductClick = (productName) => {
    onSelectProduct(productName);
    navigate("/configure");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#101411] text-white">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[130px]" />
        <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-emerald-500/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-20 lg:px-8">

        {/* Hero */}
        <section className="py-16 text-center lg:py-24">

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/5 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-orange-300">
            <Sparkles size={14} />
            EXPLORE OUR PRODUCT RANGE
          </div>

          <h1 className="mx-auto max-w-5xl text-5xl font-medium uppercase leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
            Six divisions.
            <span className="block bg-gradient-to-r from-orange-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
              Endless creation.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Explore our complete range of custom printing and
            manufacturing solutions. Choose a product and bring
            your next creative idea to life.
          </p>

        </section>

        {/* Product catalogue */}
        <section>

          <div className="mb-12">
            <p className="mb-3 text-xs font-bold tracking-[0.3em] text-orange-400">
              OUR PRODUCT DIVISIONS
            </p>
            <h2 className="text-3xl font-bold sm:text-5xl">
              Find your perfect fit<span className="text-orange-400">.</span>
            </h2>
          </div>

          {loading ? (
            <p className="py-16 text-center text-gray-400">
              Loading products...
            </p>
          ) : error ? (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-300">
              {error}
            </p>
          ) : products.length === 0 ? (
            <p className="py-16 text-center text-gray-400">
              No products available right now.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {products.map((product) => {
                const slug = product.categories?.slug;
                const Icon = productIcons[slug] || Sparkles;
                const color = productColors[slug] || "#FF754B";

                return (
                  <button
                    key={product.id}
                    onClick={() => handleProductClick(product.name)}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#1b211d] p-7 text-left transition-all duration-300 hover:-translate-y-2 hover:border-white/25 hover:bg-[#222a24] hover:shadow-2xl"
                  >

                    <div
                      className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-[60px] transition duration-500 group-hover:opacity-30"
                      style={{ backgroundColor: color }}
                    />

                    <div className="relative flex items-center justify-between">

                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/20 transition group-hover:scale-110"
                        style={{ color }}
                      >
                        <Icon size={27} strokeWidth={1.6} />
                      </div>

                      <span className="text-xs tracking-widest text-gray-500">
                        / {String(product.id).padStart(2, "0")}
                      </span>

                    </div>

                    <div className="relative mt-10">

                      <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-orange-400">
                        {product.categories?.name || "Custom Products"}
                      </p>

                      <h3 className="text-xl font-semibold tracking-tight">
                        {product.name}
                      </h3>

                      <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                        {product.description}
                      </p>

                    </div>

                    <div className="relative mt-7 flex items-center justify-between border-t border-white/10 pt-5">

                      <span className="text-[10px] font-bold tracking-[0.15em] text-gray-300">
                        CONFIGURE PRODUCT
                      </span>

                      <ArrowUpRight
                        size={19}
                        className="text-orange-400 transition group-hover:-translate-y-1 group-hover:translate-x-1"
                      />

                    </div>

                  </button>
                );
              })}

            </div>
          )}

        </section>

        {/* Bottom CTA */}
        <section className="mt-24 rounded-[32px] border border-white/10 bg-gradient-to-br from-[#191b18] to-[#101311] px-6 py-16 text-center sm:px-12">

          <h2 className="text-3xl font-black sm:text-5xl">
            Have an idea?
            <span className="block text-orange-400">
              Let's make it real.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
            Choose your product, customise the specifications
            and get an instant price for your project.
          </p>

          <button
            onClick={() => navigate("/configure")}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FF642F] px-7 py-4 text-sm font-bold transition hover:-translate-y-1 hover:bg-orange-400"
          >
            Start Configuring <ArrowUpRight size={18} />
          </button>

        </section>

      </div>
    </main>
  );
}

export default Products;
