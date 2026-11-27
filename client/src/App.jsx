
import { useEffect, useState } from "react";
import useProducts from "./hooks/useProducts";
import { getProductConfiguration } from "./services/productConfigurationService";
import { Routes, Route, useNavigate } from "react-router-dom";
import OrderReview from "./pages/OrderReview";
import CustomerProofDetail from "./pages/customer/CustomerProofDetail";
import AdminLayout from "./components/admin/AdminLayout";
import AdminOrderDetails from "./pages/admin/AdminOrderDetails";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Layers,
  Flag,
  Mountain,
  Stamp,
  Trophy,
  Scissors,
  Sparkles,
  ShieldCheck,
  Truck,
  Palette,
  MoveUpRight,
  Check,
} from "lucide-react";
import ConfigurationForm from "./components/ConfigurationForm";
import ConfigurationReview from "./components/ConfigurationReview";
import ArtworkDesigner from "./pages/ArtworkDesigner";
import ProofApproval from "./pages/ProofApproval";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Payment from "./pages/Payment";
import Signup from "./pages/customer/Signup";
import Login from "./pages/customer/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import Navbar from "./components/Navbar";
import CustomerLayout from "./components/customer/CustomerLayout";
import CustomerProfile from "./pages/customer/CustomerProfile";
import CustomerConfigure from "./pages/customer/CustomerConfigure";
import CustomerOrderReview from "./pages/customer/CustomerOrderReview";
import CustomerOrders from "./pages/customer/CustomerOrders";
import SavedDesigns from "./components/customer/SavedDesigns";
import BrowseProducts from "./pages/customer/BrowseProducts";
import CustomerProofs from "./pages/customer/CustomerProofs";
import { useAuth } from "./context/AuthContext";
import Work from "./pages/Work";
import About from "./pages/About";
import Footer from "./components/Footer";
import Products from "./pages/Products";
import Configure from "./pages/Configure";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminProduction from "./pages/admin/AdminProduction";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminCustomerDetails from "./pages/admin/AdminCustomerDetails";
import CustomerOrderDetails from "./pages/customer/CustomerOrderDetails";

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


const samples = [
  {
    title: "Product Identity",
    category: "LABELS & STICKERS",
    number: "01",
    background: "from-[#b66c39] via-[#e4b77b] to-[#34251e]",
    artwork: "LABEL",
  },
  {
    title: "Race Collection",
    category: "EVENT NUMBERS",
    number: "02",
    background: "from-[#176f68] via-[#56b8a3] to-[#172e32]",
    artwork: "0248",
  },
  {
    title: "Achievement Series",
    category: "CUSTOM TROPHIES",
    number: "03",
    background: "from-[#8e6331] via-[#d7b76d] to-[#352a20]",
    artwork: "★",
  },
];

function App() {
  const { products, loading, error } = useProducts();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [selectedProduct, setSelectedProduct] = useState(
    () => localStorage.getItem("selectedProduct") || ""
  );

  const [configuration, setConfiguration] = useState(() => {
    const saved = localStorage.getItem("configuration");
    return saved ? JSON.parse(saved) : null;
  });

  const [orderConfiguration, setOrderConfiguration] = useState(() => {
    const saved = localStorage.getItem("orderConfiguration");
    return saved ? JSON.parse(saved) : null;
  });
  const [configLoading, setConfigLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [configError, setConfigError] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const [customerOrder, setCustomerOrder] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [quantity, setQuantity] = useState("100");
  const [width, setWidth] = useState("50");
  const [height, setHeight] = useState("50");
  const [artworkElements, setArtworkElements] = useState([]);
  const [editingSavedDesignId, setEditingSavedDesignId] = useState(null);
  const [editingSavedDesignName, setEditingSavedDesignName] = useState("");
  const closeMenu = () => setMenuOpen(false);
  const [proofChangeRequest, setProofChangeRequest] = useState("");
  // useEffect(() => {
  //   if (products.length > 0 && !selectedProduct) {
  //     handleProductChange(products[0].name);
  //   }
  // }, [products]);

  useEffect(() => {
    localStorage.setItem("selectedProduct", selectedProduct);
  }, [selectedProduct]);

  useEffect(() => {
    if (configuration) {
      localStorage.setItem(
        "configuration",
        JSON.stringify(configuration)
      );
    } else {
      localStorage.removeItem("configuration");
    }
  }, [configuration]);

  useEffect(() => {
    if (orderConfiguration) {
      localStorage.setItem(
        "orderConfiguration",
        JSON.stringify(orderConfiguration)
      );
    } else {
      localStorage.removeItem("orderConfiguration");
    }
  }, [orderConfiguration]);

  const [artworkOwnerId, setArtworkOwnerId] = useState(null);

  // Load artwork belonging to the logged-in customer
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setArtworkElements([]);
      setArtworkOwnerId(null);
      return;
    }

    const storageKey = `artworkElements_${user.id}`;
    const savedArtwork = localStorage.getItem(storageKey);

    try {
      setArtworkElements(savedArtwork ? JSON.parse(savedArtwork) : []);
    } catch (error) {
      console.error("Failed to load saved artwork:", error);
      setArtworkElements([]);
    }

    setArtworkOwnerId(user.id);
  }, [user, authLoading]);

  // Save the complete artwork array for the current customer
  useEffect(() => {
    if (!user || artworkOwnerId !== user.id) return;

    const storageKey = `artworkElements_${user.id}`;

    localStorage.setItem(
      storageKey,
      JSON.stringify(artworkElements)
    );
  }, [artworkElements, user, artworkOwnerId]);

  const startNewProject = () => {
    localStorage.removeItem("selectedProduct");
    localStorage.removeItem("configuration");
    localStorage.removeItem("orderConfiguration");

    setSelectedProduct("");
    setConfiguration(null);
    setOrderConfiguration(null);
    setSelectedOptions({});
    setQuantity("100");
    setWidth("50");
    setHeight("50");
    setCurrentStep(1);
    setArtworkElements([]);
  };

  const handleProductChange = async (productName, reorderOrder = null) => {
    setSelectedProduct(productName);
    setConfiguration(null);
    setSelectedOptions({});
    setConfigError("");

    const product = products.find(
      (item) => item.name === productName
    );

    if (!product) return;

    try {
      setConfigLoading(true);

      const data = await getProductConfiguration(product.id);

      setConfiguration(data);

      const defaults = {};

      data.options.forEach((option) => {
        if (!defaults[option.option_name]) {
          defaults[option.option_name] = option.option_value;
        }
      });

      // Restore previous options when reordering
      setSelectedOptions({
        ...defaults,
        ...(reorderOrder?.selected_options || {}),
      });

      // Restore previous quantity and dimensions
      if (reorderOrder) {
        setQuantity(String(reorderOrder.quantity || 100));

        if (reorderOrder.dimensions?.width != null) {
          setWidth(String(reorderOrder.dimensions.width));
        }

        if (reorderOrder.dimensions?.height != null) {
          setHeight(String(reorderOrder.dimensions.height));
        }
      }
    } catch (error) {
      console.error("Product configuration error:", error);
      setConfigError("Unable to load product configuration.");
    } finally {
      setConfigLoading(false);
    }
  };

  const optionGroups = configuration?.options?.reduce(
    (groups, option) => {
      if (!groups[option.option_name]) {
        groups[option.option_name] = [];
      }

      groups[option.option_name].push(option);
      return groups;
    },
    {}
  ) || {};


  const numericQuantity = Math.max(0, Number(quantity) || 0);

  // Calculate additional charges for selected options
  const optionsPrice = configuration?.options?.reduce(
    (total, option) => {
      if (
        selectedOptions[option.option_name] === option.option_value
      ) {
        return total + Number(option.additional_price || 0);
      }

      return total;
    },
    0
  ) || 0;

  // Calculate unit price
  const basePrice = Number(configuration?.product?.base_price || 0);
  const unitPrice = basePrice + optionsPrice;

  // Calculate subtotal
  const subtotal = unitPrice * numericQuantity;

  // Find the highest applicable quantity discount
  const applicableDiscount = (configuration?.pricingRules || [])
    .filter(
      (rule) => numericQuantity >= Number(rule.min_quantity)
    )
    .sort(
      (a, b) => Number(b.min_quantity) - Number(a.min_quantity)
    )[0];

  const discountPercentage = Number(
    applicableDiscount?.discount_percentage || 0
  );

  const discountAmount = subtotal * discountPercentage / 100;

  const finalPrice = subtotal - discountAmount;

  const gstRate = 18;

  const gstAmount = (finalPrice * gstRate) / 100;

  const grandTotal = finalPrice + gstAmount;

  const handleContinue = (nextPath = "/order-review") => {
    if (!configuration) {
      alert("Please select a product first.");
      return;
    }

    if (
      !width || !height || !quantity ||
      Number(width) <= 0 ||
      Number(height) <= 0 ||
      Number(quantity) <= 0
    ) {
      alert("Please enter valid dimensions and quantity.");
      return;
    }

    const orderData = {
      product: configuration.product,
      dimensions: {
        width: Number(width),
        height: Number(height),
      },
      quantity: numericQuantity,
      selectedOptions: configuration.options
        .filter(
          (option) =>
            selectedOptions[option.option_name] === option.option_value
        )
        .map((option) => ({
          name: option.option_name,
          value: option.option_value,
          additionalPrice: Number(option.additional_price || 0),
        })),
      pricing: {
        basePrice,
        optionsPrice,
        unitPrice,
        subtotal,
        discountPercentage,
        discountAmount,
        gstRate,
        gstAmount,
        grandTotal,
      },
    };

    setOrderConfiguration(orderData);

    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: "/dashboard/configure",
        },
      });

      return;
    }

    navigate(nextPath);
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  return (

    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen overflow-hidden bg-[#101411] text-[#F5F5F0] selection:bg-[#FF642F] selection:text-white">
            {/* NAVBAR */}
            <Navbar />
            <main className="pt-24">


              {/* HERO */}
              <section className="relative isolate overflow-hidden bg-[#101411]">
                <div className="pointer-events-none absolute inset-0 -z-10">
                  <div className="absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[130px]" />
                  <div className="absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[130px]" />

                  <div
                    className="absolute -left-[15%] top-48 h-56 w-[130%] rotate-[-13deg] rounded-[50%] opacity-60 blur-[35px]"
                    style={{
                      background: "linear-gradient(90deg,#f5a623,#eee4b9,#00b99b,#7145e8,#ff7a28,#f5a623)",
                    }}
                  />
                  <div
                    className="absolute -left-[15%] top-72 h-44 w-[130%] rotate-[9deg] rounded-[50%] opacity-50 blur-[25px]"
                    style={{
                      background: "linear-gradient(90deg,#00b9a5,#f4bd55,#f4f4e9,#a34eff,#f25b30)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#101411]/50 via-[#101411]/25 to-[#101411]" />
                </div>

                <div className="mx-auto max-w-7xl px-5 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28">

                  <div className="mb-8 flex items-center gap-3">
                    <span className="h-px w-10 bg-[#FF642F]" />
                    <span className="text-[10px] font-bold tracking-[0.35em] text-[#FF875D]">
                      THE FUTURE OF CUSTOM PRINTING
                    </span>
                  </div>

                  <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">

                    <div>
                      <h2 className="max-w-5xl text-6xl font-medium uppercase leading-[0.93] tracking-[-0.065em] sm:text-7xl lg:text-[100px]">
                        Illuminate
                        <br />
                        your creative
                        <br />
                        <span
                          className="bg-gradient-to-r from-white via-[#d8e8db] to-[#ff875d] bg-clip-text text-transparent"
                        >
                          possibilities.
                        </span>
                      </h2>
                    </div>

                    <div className="max-w-sm pb-2 lg:pb-4">
                      <p className="text-sm leading-8 text-gray-300 md:text-base">
                        Turn your ideas into something extraordinary. Explore
                        custom labels, event numbers, trophies and precision
                        creations — all in one creative platform.
                      </p>

                      <a
                        href="#products"
                        className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#FF642F] px-7 py-4 text-xs font-bold tracking-wide text-white transition hover:-translate-y-1 hover:bg-[#ff8155] hover:shadow-xl hover:shadow-orange-500/20"
                      >
                        START YOUR PROJECT
                        <ArrowUpRight size={17} />
                      </a>

                      <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
                        <div>
                          <p className="text-2xl font-bold">06</p>
                          <p className="mt-1 text-[9px] uppercase tracking-wider text-gray-500">Divisions</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold">01</p>
                          <p className="mt-1 text-[9px] uppercase tracking-wider text-gray-500">Platform</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold">∞</p>
                          <p className="mt-1 text-[9px] uppercase tracking-wider text-gray-500">Ideas</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ABSTRACT VISUAL */}
                  <div className="relative mt-20 overflow-hidden rounded-3xl border border-white/20 bg-[#080a09] p-2 shadow-[0_30px_100px_rgba(0,0,0,0.6)] md:mt-28 md:p-3">
                    <div className="relative flex min-h-[270px] items-center justify-center overflow-hidden rounded-2xl bg-[#090c0a] md:min-h-[390px]">

                      <div className="absolute -left-20 top-20 h-56 w-[110%] rotate-[-15deg] rounded-[50%] opacity-90 blur-[12px]"
                        style={{
                          background: "linear-gradient(90deg,#ff9a37,#f3e8b9,#12c7a4,#7145e8,#ff693f)",
                        }}
                      />
                      <div className="absolute -left-20 top-48 h-40 w-[110%] rotate-[12deg] rounded-[50%] opacity-80 blur-[10px]"
                        style={{
                          background: "linear-gradient(90deg,#0cc5a3,#f4d47e,#f3f0dd,#9d5bfa,#ff663c)",
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/70" />

                      <div className="relative z-10 text-center">
                        <p className="text-[10px] font-semibold tracking-[0.5em] text-white/80">
                          DESIGN WITHOUT LIMITS
                        </p>
                        <h3 className="mt-5 text-4xl font-semibold uppercase tracking-[-0.06em] sm:text-6xl md:text-8xl">
                          Create <span className="text-[#FF642F]">Different.</span>
                        </h3>
                        <p className="mt-5 text-xs tracking-[0.2em] text-white/70">
                          YOUR VISION · OUR CRAFT
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* PRODUCT DIVISIONS */}
              <section id="products" className="border-t border-white/10 bg-[#151a16] py-24">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                  <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                      <p className="mb-4 text-[10px] font-bold tracking-[0.35em] text-[#FF754B]">
                        EXPLORE OUR WORLD
                      </p>
                      <h2 className="text-4xl font-medium uppercase leading-tight tracking-[-0.05em] md:text-6xl">
                        Six divisions.
                        <br />
                        <span className="text-gray-500">Endless creation.</span>
                      </h2>
                    </div>
                    <p className="max-w-sm text-sm leading-7 text-gray-400">
                      Discover our complete range of custom print and
                      manufacturing solutions, designed around your ideas.
                    </p>
                  </div>


                  {loading ? (
                    <div className="col-span-full py-16 text-center text-gray-400">
                      Loading products...
                    </div>
                  ) : error ? (
                    <div className="col-span-full rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-300">
                      {error}
                    </div>
                  ) : products.length === 0 ? (
                    <div className="col-span-full py-16 text-center text-gray-400">
                      No products available right now.
                    </div>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {products.map((product) => {
                        const slug = product.categories?.slug;
                        const Icon = productIcons[slug] || Sparkles;
                        const color = productColors[slug] || "#FF754B";

                        return (
                          <button
                            key={product.id}
                            onClick={() => {
                              handleProductChange(product.name);
                              document.getElementById("calculator")?.scrollIntoView({
                                behavior: "smooth",
                              });
                            }}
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
                              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#FF754B]">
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
                                EXPLORE PRODUCT
                              </span>

                              <ArrowUpRight
                                size={19}
                                className="text-[#FF754B] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                </div>
              </section>

              {/* CALCULATOR */}
              <section id="calculator" className="relative overflow-hidden bg-[#101411] py-24">
                <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-orange-500/10 blur-[130px]" />

                <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:items-center lg:px-8">

                  <div>
                    <p className="mb-4 text-[10px] font-bold tracking-[0.35em] text-[#FF754B]">
                      YOUR PROJECT STARTS HERE
                    </p>

                    <h2 className="text-5xl font-medium uppercase leading-[1.05] tracking-[-0.06em] md:text-6xl">
                      Made to fit
                      <br />
                      <span className="text-gray-500">your vision.</span>
                    </h2>

                    <p className="mt-6 max-w-md text-sm leading-8 text-gray-400">
                      Select your product, specify your dimensions and quantity,
                      and prepare your order for configuration.
                    </p>

                    <div className="mt-10 space-y-6">
                      {[
                        [ShieldCheck, "Custom product configurations"],
                        [Palette, "Personalised artwork and design"],
                        [Truck, "Production and order tracking"],
                      ].map(([Icon, label]) => (
                        <div key={label} className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF642F]/10 text-[#FF754B]">
                            <Icon size={19} />
                          </div>
                          <span className="text-sm text-gray-300">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {currentStep === 1 && (
                    <ConfigurationForm
                      products={products}
                      selectedProduct={selectedProduct}
                      handleProductChange={handleProductChange}
                      configLoading={configLoading}
                      configError={configError}
                      configuration={configuration}
                      optionGroups={optionGroups}
                      selectedOptions={selectedOptions}
                      setSelectedOptions={setSelectedOptions}
                      width={width}
                      setWidth={setWidth}
                      height={height}
                      setHeight={setHeight}
                      quantity={quantity}
                      setQuantity={setQuantity}
                      numericQuantity={numericQuantity}
                      basePrice={basePrice}
                      optionsPrice={optionsPrice}
                      unitPrice={unitPrice}
                      subtotal={subtotal}
                      discountPercentage={discountPercentage}
                      discountAmount={discountAmount}
                      gstRate={gstRate}
                      gstAmount={gstAmount}
                      grandTotal={grandTotal}
                      handleContinue={handleContinue}
                    />
                  )}

                  {currentStep === 2 && orderConfiguration && (
                    <ConfigurationReview
                      orderConfiguration={orderConfiguration}
                      onEdit={() => setCurrentStep(1)}
                      onContinue={() => setCurrentStep(3)}
                    />
                  )}
                  {currentStep === 3 && orderConfiguration && (
                    <ArtworkDesigner
                      orderConfiguration={orderConfiguration}
                      artworkElements={artworkElements}
                      setArtworkElements={setArtworkElements}
                      onBack={() => setCurrentStep(2)}
                      onContinue={() => setCurrentStep(4)}
                    />
                  )}

                </div>
              </section>

              {/* GALLERY */}
              <section id="work" className="bg-[#151a16] py-24">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                  <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                      <p className="mb-4 text-[10px] font-bold tracking-[0.35em] text-[#FF754B]">
                        SELECTED CREATIONS
                      </p>
                      <h2 className="text-4xl font-medium uppercase tracking-[-0.05em] md:text-6xl">
                        Ideas made <span className="text-gray-500">visible.</span>
                      </h2>
                    </div>
                    <p className="max-w-xs text-sm leading-7 text-gray-400">
                      A glimpse into the creative possibilities across our product divisions.
                    </p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-3">
                    {samples.map((sample) => (
                      <div key={sample.number} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#202520]">
                        <div className={`relative flex aspect-[4/4.5] items-center justify-center overflow-hidden bg-gradient-to-br ${sample.background}`}>
                          <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/0" />
                          <div className="relative flex h-48 w-48 rotate-[-7deg] flex-col items-center justify-center rounded-2xl border border-white/50 bg-white/85 p-5 text-[#171a17] shadow-2xl transition duration-500 group-hover:rotate-0 group-hover:scale-105">
                            <span className="text-[9px] font-black tracking-[0.3em]">DIGITAL HEROES</span>
                            <span className="my-5 text-5xl font-black">{sample.artwork}</span>
                            <span className="text-[9px] font-bold tracking-widest">{sample.category}</span>
                          </div>
                          <span className="absolute left-5 top-5 text-xs font-bold text-white/80">
                            / {sample.number}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-5">
                          <div>
                            <p className="text-[9px] font-bold tracking-widest text-[#FF754B]">{sample.category}</p>
                            <h3 className="mt-2 text-lg font-semibold">{sample.title}</h3>
                          </div>
                          <MoveUpRight className="text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF754B]" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* CTA */}
              <section id="about" className="relative overflow-hidden bg-[#101411] py-24">
                <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

                <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
                  <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#1b211d] p-8 md:p-16">
                    <p className="text-[10px] font-bold tracking-[0.35em] text-[#FF754B]">
                      YOUR NEXT IDEA STARTS HERE
                    </p>

                    <div className="mt-6 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
                      <h2 className="max-w-3xl text-4xl font-medium uppercase leading-tight tracking-[-0.055em] md:text-6xl">
                        Don't just imagine it.
                        <span className="block text-gray-500">Make it happen.</span>
                      </h2>

                      <a
                        href="#products"
                        className="flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#FF642F] px-7 py-4 text-xs font-bold tracking-widest transition hover:-translate-y-1 hover:bg-[#ff8155]"
                      >
                        LET'S CREATE <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              {/* FOOTER */}
              <Footer />
            </main>
          </div>
        } />

      <Route
        path="/products"
        element={
          <>
            <Navbar />
            <Products
              products={products}
              loading={loading}
              error={error}
              onSelectProduct={handleProductChange}
            />
            <Footer />
          </>
        }
      />

      <Route
        path="/configure"
        element={
          <>
            <Navbar />
            <Configure
              products={products}
              selectedProduct={selectedProduct}
              handleProductChange={handleProductChange}
              configLoading={configLoading}
              configError={configError}
              configuration={configuration}
              optionGroups={optionGroups}
              selectedOptions={selectedOptions}
              setSelectedOptions={setSelectedOptions}
              width={width}
              setWidth={setWidth}
              height={height}
              setHeight={setHeight}
              quantity={quantity}
              setQuantity={setQuantity}
              numericQuantity={numericQuantity}
              basePrice={basePrice}
              optionsPrice={optionsPrice}
              unitPrice={unitPrice}
              subtotal={subtotal}
              discountPercentage={discountPercentage}
              discountAmount={discountAmount}
              gstRate={gstRate}
              gstAmount={gstAmount}
              grandTotal={grandTotal}
              handleContinue={handleContinue}
            />
            <Footer />
          </>
        }
      />

      <Route
        path="/work"
        element={
          <>
            <Navbar />
            <Work />
            <Footer />
          </>
        }
      />
      <Route
        path="/about"
        element={
          <>
            <Navbar />
            <About />
            <Footer />
          </>
        }
      />
      <Route
        path="/order-review"
        element={
          <OrderReview
            orderConfiguration={orderConfiguration}
            onEdit={() => navigate("/")}
          />
        }
      />

      <Route
        path="/artwork"
        element={
          <ArtworkDesigner
            orderConfiguration={orderConfiguration}
            artworkElements={artworkElements}
            setArtworkElements={setArtworkElements}
            savedDesignId={editingSavedDesignId}
            savedDesignName={editingSavedDesignName}
            onBack={() => navigate("/order-review")}
            onContinue={() => navigate("/proof")}
          />
        }
      />

      <Route
        path="/proof"
        element={
          <ProofApproval
            orderConfiguration={orderConfiguration}
            artworkElements={artworkElements}
          />
        }
      />

      <Route
        path="/checkout"
        element={
          <Checkout orderConfiguration={orderConfiguration} artworkElements={artworkElements} />
        }
      />

      <Route
        path="/order-confirmation"
        element={<OrderConfirmation />}
      />

      <Route
        path="/payment"
        element={<Payment />}
      />

      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <CustomerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<CustomerDashboard />} />
        <Route path="profile" element={<CustomerProfile />} />

        <Route
          path="configure"
          element={
            <CustomerConfigure
              products={products}
              selectedProduct={selectedProduct}
              handleProductChange={handleProductChange}
              configLoading={configLoading}
              configError={configError}
              configuration={configuration}
              optionGroups={optionGroups}
              selectedOptions={selectedOptions}
              setSelectedOptions={setSelectedOptions}
              width={width}
              setWidth={setWidth}
              height={height}
              setHeight={setHeight}
              quantity={quantity}
              setQuantity={setQuantity}
              numericQuantity={numericQuantity}
              basePrice={basePrice}
              optionsPrice={optionsPrice}
              unitPrice={unitPrice}
              subtotal={subtotal}
              discountPercentage={discountPercentage}
              discountAmount={discountAmount}
              gstRate={gstRate}
              gstAmount={gstAmount}
              grandTotal={grandTotal}
              handleContinue={handleContinue}
              artworkElements={artworkElements}
              setArtworkElements={setArtworkElements}
              setEditingSavedDesignId={setEditingSavedDesignId}
              setEditingSavedDesignName={setEditingSavedDesignName}
            />
          }
        />
        <Route
          path="order-review"
          element={
            <CustomerOrderReview
              orderConfiguration={orderConfiguration}
            />
          }
        />
        <Route
          path="artwork"
          element={
            <ArtworkDesigner
              orderConfiguration={orderConfiguration}
              artworkElements={artworkElements}
              setArtworkElements={setArtworkElements}
              savedDesignId={editingSavedDesignId}
              savedDesignName={editingSavedDesignName}
              onBack={() => navigate("/dashboard/order-review")}
              onContinue={() => navigate("/dashboard/proof")}
            />
          }
        />
        <Route
          path="proof"
          element={
            <ProofApproval
              orderConfiguration={orderConfiguration}
              artworkElements={artworkElements}
              proofChangeRequest={proofChangeRequest}
              setProofChangeRequest={setProofChangeRequest}
              onBack={() => navigate("/dashboard/artwork")}
              onContinue={() => navigate("/dashboard/checkout")}
            />
          }
        />
        <Route
          path="checkout"
          element={
            <Checkout
              orderConfiguration={orderConfiguration}
              artworkElements={artworkElements}
              onBack={() => navigate("/dashboard/proof")}
              onOrderCreated={(order) => {
                setCustomerOrder(order);
                navigate("/dashboard/payment");
              }}
            />
          }
        />
        <Route
          path="payment"
          element={
            <OrderConfirmation
              order={customerOrder}
              isCustomerFlow={true}
            />
          }
        />

        <Route path="orders" element={<CustomerOrders />} />
        <Route
          path="orders/:id"
          element={<CustomerOrderDetails />}
        />
        <Route
          path="saved-designs"
          element={<SavedDesigns />}
        />
        <Route
          path="browse-products"
          element={<BrowseProducts />}
        />
        <Route
          path="proofs"
          element={<CustomerProofs />}
        />

        <Route
          path="proofs/:id"
          element={<CustomerProofDetail />}
        />

      </Route>

      <Route element={<AdminProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="orders/:id" element={<AdminOrderDetails />} />
          <Route path="production" element={<AdminProduction />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="customers/:id" element={<AdminCustomerDetails />} />
        </Route>
      </Route>

    </Routes>
  );
}

export default App;
