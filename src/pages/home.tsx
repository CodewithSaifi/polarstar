import React from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle,
  ChevronRight,
  HelpCircle,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
  Users,
  Wrench,
  FileCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const phoneDisplay = "+91 8851295651";
const phoneHref = "+91 8851295651";
const whatsappHref =
  "https://wa.me/+918851295651?text=Hello%20Polarstar%2C%20I%20would%20like%20to%20enquire%20about%20sanitary%20and%20plumbing%20products.";
const shopAddress = `GROUND FLOOR, 86/10, PRAKASH INDUSTRIAL ESTATE,
  SAHIBABAD, Ghaziabad, Uttar Pradesh, 201005`;

const navItems = [
  { label: "About", id: "about" },
  { label: "Products", id: "products" },
  { label: "Brands", id: "brands" },
  { label: "Gallery", id: "projects" },
  { label: "FAQs", id: "faqs" },
];

const brands = [
  "JAQUAR",
  "HINDWARE",
  "CERA",
  "PARRYWARE",
  "ASTRAL PIPES",
  "WATERTEC",
  "PRAYAG",
];

const categories = [
  {
    title: "Sanitary Ware",
    desc: "Toilets, WC units, wash basins, urinals, and concealed systems.",
    img: "https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&q=80&w=900",
  },
  {
    title: "Bathroom Fittings",
    desc: "Taps, showers, mixers, diverters, drains, and premium fixtures.",
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=900",
  },
  {
    title: "Plumbing Materials",
    desc: "Pipes, valves, water tanks, fittings, adhesives, and project supply.",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=900",
  },
  {
    title: "Tiles & Accessories",
    desc: "Floor tiles, wall tiles, bathroom accessories, shelves, and finishes.",
    img: "https://images.unsplash.com/photo-1523413363574-c30aa1c2a516?auto=format&fit=crop&q=80&w=900",
  },
];

const products = [
  {
    name: "Wall Mounted Basin Mixer",
    brand: "Jaquar",
    detail: "Solid brass body, chrome finish, ceramic cartridge.",
    image:
      "https://images.unsplash.com/photo-1596180737956-00cb917e382b?q=80&w=800",
  },
  {
    name: "Rimless One-Piece WC",
    brand: "Hindware",
    detail: "Premium ceramic, dual flush, easy-clean surface.",
    image:
      "https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "CPVC Pipe & Valve Set",
    brand: "Astral Pipes",
    detail: "Reliable hot and cold water plumbing material.",
    image:
      "https://images.unsplash.com/photo-1590479773265-7464e5d48118?auto=format&fit=crop&q=80&w=800",
  },
];

const whyChoose = [
  {
    title: "GeM Registered Supplier",
    desc: "Registered on GeM (Government e Marketplace) with proven experience in handling government orders.",
    icon: CheckCircle,
  },
  {
    title: "Multiple Premium Brands",
    desc: "Compare trusted sanitary, tile, and plumbing brands in one place.",
    icon: Award,
  },
  {
    title: "Genuine Products",
    desc: "Original products with reliable supply channels and warranty support.",
    icon: ShieldCheck,
  },
  {
    title: "Wholesale & Retail Pricing",
    desc: "Clear pricing for homeowners, plumbers, contractors, and bulk buyers.",
    icon: PackageCheck,
  },
  {
    title: "Bulk Order Support",
    desc: "Coordinated material supply for apartments, villas, offices, and shops.",
    icon: Truck,
  },
];

const dealerNetwork = [
        {
          state: "Bihar",
          cities: "Katihar, Purnia, Darbhanga, Begusarai, Kishanganj",
        },
        {
          state: "West Bengal",
          cities: "Chanchal, Dalkola, Malda",
        },
        {
          state: "Uttarakhand",
          cities: "Haldwani, Rudrapur",
        },
        {
          state: "Odisha",
          cities: "Bhubaneswar, Cuttack",
        },
      ];

const services = [
  {
    title: "Home Bathroom Solutions",
    desc: "Complete product selection for new bathrooms and renovations.",
    icon: Wrench,
  },
  {
    title: "Commercial Supply",
    desc: "Sanitaryware, fittings, and plumbing material supply for project sites.",
    icon: Building2,
  },
  {
    title: "Plumbing Consultation",
    desc: "Guidance on compatible pipes, valves, fittings, tanks, and fixtures.",
    icon: HelpCircle,
  },
  {
    title: "Plumbing Services",
    desc: "Professional plumbing solutions including installation, repair, and maintenance for residential and commercial needs.",
    icon: Wrench,
  },
  {
    title: "Toilet & Bathroom Cleaning",
    desc: "Deep cleaning services for toilets and bathrooms ensuring hygiene, stain removal, and a fresh, sanitized environment.",
    icon: Sparkles,
  },
];

const gallery = [
  {
    title: "Modern Bathroom Setup",
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=900",
  },
  {
    title: "Tile & Fixture Display",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=900",
  },
  {
    title: "Completed Wash Area",
    img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=900",
  },
];

const testimonials = [
  "Polarstar helped us choose the right fittings and plumbing material for our new house. The products were genuine and delivered on time.",
  "Good stock availability and practical guidance. We regularly buy pipes, valves, and bathroom fittings for project work.",
  "The team explained brand options clearly and gave fair pricing for our bulk sanitaryware order.",
];

const faqs = [
  {
    question: "Do you offer bulk discounts?",
    answer:
      "Yes. Bulk pricing is available for contractors, plumbers, builders, and project orders depending on quantity and product category.",
  },
  {
    question: "Can you recommend brands for my budget?",
    answer:
      "Yes. The team can suggest suitable options across premium, mid-range, and value brands based on use, durability, and budget.",
  },
  {
    question: "Do you provide installation?",
    answer:
      "The store focuses on product supply and consultation. Installation support can be discussed based on your location and project needs.",
  },
  {
    question: "Do you sell both retail and wholesale?",
    answer:
      "Yes. Polarstar serves homeowners, plumbers, contractors, and commercial buyers with retail and wholesale availability.",
  },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      <div className="bg-[#1e3a5f] text-white text-sm py-2 px-4 md:px-8 hidden md:flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-6">
          <a
            href={`tel:${phoneHref}`}
            className="flex items-center gap-2 hover:text-[#0ea5a4] transition-colors">
            <Phone className="w-4 h-4 text-[#0ea5a4]" />
            <span>{phoneDisplay}</span>
          </a>

          <a
            href="mailto:sales@polarstar.com"
            className="flex items-center gap-2 hover:text-[#0ea5a4] transition-colors">
            <Mail className="w-4 h-4 text-[#0ea5a4]" />
            <span>sales@polarstar.com</span>
          </a>

        </div>

        <div className="flex items-center gap-2 text-white/90">
          <MapPin className="w-4 h-4 text-[#f59e0b]" />
          <span>{shopAddress}</span>
        </div>
    </div>

<nav
  className={`sticky top-0 z-40 transition-all duration-300 ${
    isScrolled
      ? "bg-[#fafafa]/90 backdrop-blur-md shadow-sm py-4"
      : "bg-[#fafafa] py-6"
  }`}
>
  <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
    
    {/* Logo */}
    <Link
      href="/"
      className="flex items-center gap-2 group"
      aria-label="Polarstar home"
    >
      <div className="w-10 h-10 bg-[#1e3a5f] flex items-center justify-center rounded-sm group-hover:bg-[#0ea5a4] transition-colors">
        <span className="text-white font-bold text-xl tracking-tighter">
          P
        </span>
      </div>

      <span className="font-bold text-2xl tracking-tight text-[#1e3a5f] group-hover:text-[#0ea5a4] transition-colors">
        POLARSTAR
      </span>
    </Link>

    {/* Desktop Menu */}
    <div className="hidden lg:flex items-center gap-8 font-medium">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollTo(item.id)}
          className="text-[#1e3a5f] hover:text-[#0ea5a4] transition-colors relative"
        >
          {item.label}
        </button>
      ))}

      {/* CTA Button */}
      <Button
        onClick={() => scrollTo("contact")}
        className="rounded-sm bg-[#0ea5a4] hover:bg-[#0b8c8a] text-white shadow-md"
      >
        Get Quote
      </Button>
    </div>

    {/* Mobile Menu Icon */}
    <button
      className="lg:hidden text-[#1e3a5f]"
      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      aria-label="Toggle navigation menu"
    >
      {mobileMenuOpen ? (
        <X className="w-6 h-6" />
      ) : (
        <Menu className="w-6 h-6" />
      )}
    </button>
  </div>
</nav>

{/* Mobile Menu */}
{mobileMenuOpen && (
  <div className="fixed inset-0 top-[72px] bg-[#f3efe4] z-30 p-4 lg:hidden border-t">
    <div className="flex flex-col gap-6 text-lg font-medium">
      
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollTo(item.id)}
          className="text-left py-2 border-b text-[#1e3a5f] hover:text-[#0ea5a4] transition"
        >
          {item.label}
        </button>
      ))}

      <Button
        onClick={() => scrollTo("contact")}
        className="w-full mt-4 rounded-sm bg-[#0ea5a4] text-white hover:bg-[#0b8c8a]"
      >
        Get Quote
      </Button>
    </div>
  </div>
)}

<main>

  <section className="bg-[#fafafa] relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden border-b">
  <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center">
    
    <div className="max-w-2xl">
      
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0ea5a4]/5 border border-[#0ea5a4]/30 text-sm font-medium mb-6 text-[#0ea5a4]">
        <span className="w-2 h-2 rounded-full bg-green-400" />
        Complete Bathroom & Plumbing Solutions Under One Roof
      </div>

      {/* Heading */}
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-[#1e3a5f] mb-6 tracking-tight">
        Built for <span className="text-[#0ea5a4]">trades</span>, designed
        for <span className="text-[#0ea5a4]">homes</span>.
      </h1>

      {/* Text */}
      <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
        Trusted brands. Durable products. Best prices. Explore bathroom
        fittings, sanitaryware, plumbing materials, tiles, and
        accessories with expert guidance.
      </p>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4">
        <Button
          size="lg"
          className="rounded-sm bg-[#0ea5a4] text-white hover:bg-[#0b8c8a] h-14 px-8 text-base shadow-md"
          onClick={() => scrollTo("products")}
        >
          Explore Products <ArrowRight className="ml-2 w-5 h-5" />
        </Button>

        <Button
          size="lg"
          variant="outline"
          className="rounded-sm h-14 px-8 text-base border-[#0ea5a4] text-[#0ea5a4] hover:bg-[#0ea5a4]/10"
          onClick={() => scrollTo("brands")}
        >
          View Brands
        </Button>
      </div>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-3 gap-5 border-t pt-8">
        <div>
          <div className="text-3xl font-bold text-[#1e3a5f]">15+</div>
          <div className="text-sm text-gray-500 mt-1">Years Experience</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-[#1e3a5f]">2500+</div>
          <div className="text-sm text-gray-500 mt-1">Products in Stock</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-[#1e3a5f]">50+</div>
          <div className="text-sm text-gray-500 mt-1">Top Brands</div>
        </div>
      </div>
    </div>

    {/* Image */}
    <div className="relative">
      <div className="aspect-[4/5] md:aspect-square bg-gray-100 rounded-sm overflow-hidden relative shadow-xl">
        <img
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a"
          alt="Modern bathroom"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent" />

        <div className="absolute bottom-0 left-0 p-8 text-white">
          <div className="font-semibold text-xl mb-2 bg-[#f59e0b] inline-block px-3 py-1">
            Trade Showroom Open
          </div>
          <p className="text-white/80 text-sm">
            Visit us to compare brands, finishes, fixtures, and complete product setups.
          </p>
        </div>
      </div>
    </div>
  </div>
  </section>

  <section id="brands" className="py-16 bg-white border-b scroll-mt-24">
  <div className="container mx-auto px-4 md:px-8 text-center">
    
    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-8">
      Multi-brand sanitary and plumbing showroom
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {brands.map((brand) => (
        <div
          key={brand}
          className="group border bg-white rounded-sm p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-[#0ea5a4] transition-all"
        >
          <div className="text-xl font-black tracking-tight text-[#1e3a5f] min-h-14 flex items-center justify-center">
            {brand}
          </div>

          <button
            onClick={() => scrollTo("products")}
            className="mt-4 text-xs font-bold uppercase tracking-wider text-[#0ea5a4] group-hover:text-[#1e3a5f]"
          >
            View Products
          </button>
        </div>
      ))}
    </div>
  </div>
  </section>

  <section id="about" className="py-24 bg-[#fafafa] scroll-mt-24">
  <div className="container mx-auto px-4 md:px-8">
    <div className="grid md:grid-cols-2 gap-16 items-center">
      
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-6 tracking-tight">
          A practical showroom for <span className="text-[#0ea5a4]">retail</span> and <span className="text-[#0ea5a4]">wholesale</span> buyers
        </h2>

        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
          Polarstar is a sanitary and plumbing store built around trust,
          range, and real product knowledge.
        </p>

        <p className="text-lg text-gray-600 leading-relaxed">
          We support both retail and wholesale buyers with fast supply and expert guidance.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <img
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3"
          className="rounded-sm shadow-md object-cover h-64 w-full hover:scale-105 transition"
        />
        <img
          src="https://images.unsplash.com/photo-1742134131017-44d377a611b1"
          className="rounded-sm shadow-md object-cover h-64 w-full mt-8 hover:scale-105 transition"
        />
      </div>
    </div>
  </div>
  </section>

  <section id="products" className="py-24 border-t bg-white scroll-mt-24">
  <div className="container mx-auto px-4 md:px-8">
    
    {/* Header */}
    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
      
      <div className="max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4 tracking-tight">
          Product <span className="text-[#0ea5a4]">Categories</span>
        </h2>

        <p className="text-gray-600 text-lg">
          Clear product sections for bathrooms, water supply, plumbing
          work, tiles, and accessories.
        </p>
      </div>

      <Button
        // variant="outline"
        className="rounded-sm border-[#0ea5a4] text-[#0ea5a4] hover:bg-[#0ea5a4] hover:text-white transition"
        onClick={() => scrollTo("contact")}
      >
        Request Catalog
      </Button>
    </div>

    {/* Cards */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.map((cat) => (
        <article
          key={cat.title}
          className="group cursor-pointer relative overflow-hidden rounded-sm border bg-white shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all"
        >
          
          {/* Image */}
          <div className="aspect-square overflow-hidden bg-gray-100">
            <img
              src={cat.img}
              alt={cat.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Content */}
          <div className="p-6 relative z-10">
            <h3 className="text-xl font-bold text-[#1e3a5f] mb-2 flex items-center justify-between">
              {cat.title}
              
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#0ea5a4] group-hover:translate-x-1 transition-all" />
            </h3>

            <p className="text-gray-600 text-sm">{cat.desc}</p>
          </div>
        </article>
      ))}
    </div>
  </div>
  </section>
       
  <section className="py-24 bg-[#1e3a5f] text-white">
  <div className="container mx-auto px-4 md:px-8">
    
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
        Featured <span className="text-[#0ea5a4]">Products</span>
      </h2>

      <p className="text-white/70 max-w-2xl mx-auto">
        Best-selling and premium items frequently requested by
        homeowners, plumbers, and contractors.
      </p>
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-8">
      {products.map((product) => (
        <article
          key={product.name}
          className="bg-white text-gray-800 rounded-sm overflow-hidden border border-white/10 hover:-translate-y-2 hover:shadow-2xl transition-all group"
        >
          
          {/* Image */}
          <div className="aspect-video bg-gray-100 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Content */}
          <div className="p-6">
            
            {/* Brand */}
            <div className="text-xs font-bold text-[#0ea5a4] mb-2 tracking-wider uppercase">
              {product.brand}
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold mb-2 text-[#1e3a5f]">
              {product.name}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-6">
              {product.detail}
            </p>

            {/* Button */}
            <Button
              className="w-full rounded-sm bg-[#0ea5a4] text-white hover:bg-[#0b8c8a] shadow-md"
              onClick={() => scrollTo("contact")}
            >
              Enquire Now
            </Button>
          </div>
        </article>
      ))}
    </div>
  </div>
  </section>      

  <section className="py-24 bg-white border-t">
  <div className="container mx-auto px-4 md:px-8">
    
    {/* Header */}
    <div className="max-w-2xl mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4 tracking-tight">
        Why <span className="text-[#0ea5a4]">Choose Us</span>
      </h2>

      <p className="text-gray-600 text-lg">
        The buying experience is built for people who need dependable
        products, transparent advice, and fast availability.
      </p>
    </div>

    {/* Cards */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
      {whyChoose.map((item) => {
        const Icon = item.icon;
        return (
          <article
            key={item.title}
            className="group bg-white border border-gray-200 p-6 rounded-sm hover:shadow-xl hover:-translate-y-2 hover:border-[#0ea5a4] transition-all relative overflow-hidden"
          >

            {/* Icon */}
            <Icon className="w-8 h-8 text-[#0ea5a4] mb-5 group-hover:scale-110 transition-transform" />

            {/* Title */}
            <h3 className="font-bold text-[#1e3a5f] mb-2">
              {item.title}
            </h3>

            {/* Desc */}
            <p className="text-sm text-gray-600 leading-relaxed">
              {item.desc}
            </p>
          </article>
        );
      })}
    </div>
  </div>
  </section>

  <section className="py-24 bg-[#fafafa] border-t">
  <div className="container mx-auto px-4 md:px-8">
    
    {/* Header */}
    <div className="mb-12 max-w-2xl">
      <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">
        Our Dealer Network <span className="text-[#0ea5a4]">Across India</span>
      </h2>

      <p className="text-gray-600">
        We have an active dealer and supply network across multiple
        states, enabling smooth logistics and fast order fulfillment.
      </p>
    </div>

    {/* Grid */}
    <div className="grid md:grid-cols-3 gap-6">
      
      {dealerNetwork.map((item) => (
        <div
          key={item.state}
          className="group p-6 bg-white rounded-sm shadow-sm border border-gray-200 hover:shadow-xl hover:-translate-y-2 hover:border-[#0ea5a4] transition-all relative overflow-hidden"
        >

          {/* State */}
          <h3 className="font-semibold text-lg mb-2 text-[#1e3a5f]">
            {item.state}
          </h3>

          {/* Cities */}
          <p className="text-sm text-gray-600 leading-relaxed">
            {item.cities}
          </p>

          {/* Bottom highlight */}
          <div className="mt-4 text-xs text-[#f59e0b] font-medium opacity-0 group-hover:opacity-100 transition">
            Active Dealer Network
          </div>
        </div>
      ))}
    </div>
  </div>
  </section>

  <section className="py-24 border-t bg-white">
  <div className="container mx-auto px-4 md:px-8">
    
    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
      
      {/* Left Content */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4 tracking-tight">
          Our <span className="text-[#0ea5a4]">Services</span>
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed">
          From single bathroom upgrades to commercial supply needs,
          Polarstar helps buyers select, compare, and source materials
          with confidence.
        </p>
      </div>

      {/* Services Cards */}
      <div className="grid sm:grid-cols-2 gap-5">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article
              onClick={() => scrollTo("contact")}
              key={service.title}
              className="group border border-gray-200 bg-white p-6 rounded-sm hover:border-[#0ea5a4] hover:shadow-xl hover:-translate-y-2 transition-all cursor-pointer relative overflow-hidden"
            >

              {/* Icon */}
              <Icon className="w-8 h-8 text-[#0ea5a4] mb-4 group-hover:scale-110 transition-transform" />

              {/* Title */}
              <h3 className="font-bold text-[#1e3a5f] mb-2">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {service.desc}
              </p>

              {/* Bottom CTA hint */}
              <div className="mt-4 text-xs text-[#f59e0b] font-medium opacity-0 group-hover:opacity-100 transition">
                Click to enquire →
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </div>
  </section>

  <section id="projects" className="py-24 bg-[#fafafa] border-t scroll-mt-24">
  <div className="container mx-auto px-4 md:px-8">
    
    {/* Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4 tracking-tight">
        Projects & <span className="text-[#0ea5a4]">Gallery</span>
      </h2>

      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        A look at bathroom installations, product setups, and completed
        finishes similar to what customers can plan with our product
        range.
      </p>
    </div>

    {/* Grid */}
    <div className="grid md:grid-cols-3 gap-6">
      {gallery.map((item) => (
        <article
          key={item.title}
          className="group relative overflow-hidden rounded-sm border border-gray-200 shadow-sm aspect-[4/5] bg-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all"
        >
          
          {/* Image */}
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-[#1e3a5f]/30 to-transparent group-hover:from-[#1e3a5f]/90 transition-all" />

          {/* Title */}
          <h3 className="absolute bottom-6 left-6 right-6 text-white font-bold text-xl">
            {item.title}
          </h3>

          {/* Hover CTA */}
          {/* <div className="absolute bottom-2 left-6 text-sm text-[#f59e0b] opacity-0 group-hover:opacity-100 transition">
            View Project →
          </div> */}
        </article>
      ))}
    </div>
  </div>
  </section>

  <section className="py-24 border-t bg-white">
  <div className="container mx-auto px-4 md:px-8">
    
    {/* Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4 tracking-tight">
        Customer <span className="text-[#0ea5a4]">Reviews</span>
      </h2>

      <p className="text-gray-600 text-lg">
        Local feedback from retail and trade customers.
      </p>
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-6">
      {testimonials.map((review, index) => (
        <article
          key={review}
          className="group bg-[#fafafa] border border-gray-200 p-7 rounded-sm shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all relative overflow-hidden"
        >

          {/* Quote */}
          <p className="text-gray-700 leading-relaxed mb-6 italic">
            “{review}”
          </p>

          {/* User */}
          <div className="font-bold text-[#1e3a5f]">
            Customer {index + 1}
          </div>

          {/* Tag */}
          <div className="text-sm text-[#f59e0b] mt-1">
            Verified local buyer
          </div>

          {/* Stars */}
          <div className="mt-3 text-[#0ea5a4] text-sm">
            ★★★★★
          </div>
        </article>
      ))}
    </div>
  </div>
  </section>

  <section id="faqs" className="py-24 bg-[#fafafa] border-t scroll-mt-24">
  <div className="container mx-auto px-4 md:px-8">
    
    {/* Header */}
    <div className="max-w-2xl mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4 tracking-tight">
        <span className="text-[#0ea5a4]">FAQs</span> – Common Questions
      </h2>

      <p className="text-gray-600 text-lg">
        Common questions customers ask before visiting or placing an order.
      </p>
    </div>

    {/* Grid */}
    <div className="grid md:grid-cols-2 gap-5">
      {faqs.map((faq) => (
        <article
          key={faq.question}
          className="group bg-white border border-gray-200 p-6 rounded-sm hover:shadow-lg hover:-translate-y-1 hover:border-[#0ea5a4] transition-all relative overflow-hidden"
        >

          {/* Question */}
          <h3 className="font-bold text-[#1e3a5f] mb-3 flex justify-between items-center">
            {faq.question}
            <span className="text-[#0ea5a4] text-xl group-hover:rotate-45 transition-transform">
              +
            </span>
          </h3>

          {/* Answer */}
          <p className="text-gray-600 leading-relaxed text-sm">
            {faq.answer}
          </p>
        </article>
      ))}
    </div>
  </div>
  </section>

  <section id="contact" className="py-24 bg-white scroll-mt-24">
  <div className="container mx-auto px-4 md:px-8">
    
    <div className="grid lg:grid-cols-2 gap-16">
      
      {/* Left */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-6 tracking-tight">
          Visit The <span className="text-[#0ea5a4]">Showroom</span>
        </h2>

        <p className="text-lg text-gray-600 mb-12">
          Get quotes, inspect products firsthand, or discuss project
          requirements with our team. Call or message directly — quick response guaranteed.
        </p>

        <div className="space-y-8">
          
          {/* Address */}
          <div className="flex items-start gap-4 group">
            <div className="w-12 h-12 bg-[#0ea5a4]/10 rounded-sm flex items-center justify-center shrink-0 group-hover:bg-[#0ea5a4]/20 transition">
              <MapPin className="w-6 h-6 text-[#0ea5a4]" />
            </div>
            <div>
              <h3 className="font-bold text-[#1e3a5f] mb-1">
                Shop Address
              </h3>
              <p className="text-gray-600">{shopAddress}</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-4 group">
            <div className="w-12 h-12 bg-[#0ea5a4]/10 rounded-sm flex items-center justify-center shrink-0 group-hover:bg-[#0ea5a4]/20 transition">
              <Phone className="w-6 h-6 text-[#0ea5a4]" />
            </div>
            <div>
              <h3 className="font-bold text-[#1e3a5f] mb-1">Phone</h3>
              <a
                href={`tel:${phoneHref}`}
                className="text-[#0ea5a4] hover:underline font-medium block mb-1"
              >
                {phoneDisplay}
              </a>
              <p className="text-sm text-gray-500">
                Mon-Sat, 9:00 AM - 7:00 PM
              </p>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="flex items-start gap-4 group">
            <div className="w-12 h-12 bg-[#25D366]/10 rounded-sm flex items-center justify-center shrink-0 group-hover:bg-[#25D366]/20 transition">
              <MessageCircle className="w-6 h-6 text-[#25D366]" />
            </div>
            <div>
              <h3 className="font-bold text-[#1e3a5f] mb-1">WhatsApp</h3>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="text-[#25D366] hover:underline font-medium block"
              >
                Click to chat
              </a>
              <p className="text-sm text-gray-500">
                Instant replies for pricing & availability
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4 group">
            <div className="w-12 h-12 bg-[#0ea5a4]/10 rounded-sm flex items-center justify-center shrink-0 group-hover:bg-[#0ea5a4]/20 transition">
              <Mail className="w-6 h-6 text-[#0ea5a4]" />
            </div>
            <div>
              <h3 className="font-bold text-[#1e3a5f] mb-1">Email</h3>
              <a
                href="mailto:sales@polarstar.com"
                className="text-[#0ea5a4] hover:underline font-medium block"
              >
                sales@polarstar.com
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Right - Map */}
      <div className="h-[420px] lg:h-auto bg-gray-100 rounded-sm overflow-hidden border shadow-md relative group">
        
        <iframe
          title="Polarstar Google Map location"
          src="https://www.google.com/maps?q=GROUND+FLOOR,+86/10,+PRAKASH+INDUSTRIAL+ESTATE,+SAHIBABAD,+Ghaziabad,+Uttar+Pradesh,+201005&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Overlay CTA */}
        <a
          href="https://maps.google.com"
          target="_blank"
          className="absolute bottom-4 right-4 bg-[#0ea5a4] text-white text-sm px-4 py-2 rounded shadow-md hover:bg-[#0b8c8a] transition"
        >
          Open in Maps →
        </a>

      </div>
    </div>
  </div>
  </section>

</main>

<footer className="bg-[#1e3a5f] text-white pt-16 pb-8">
  <div className="container mx-auto px-4 md:px-8">

    {/* Top Grid */}
    <div className="grid md:grid-cols-4 gap-10 mb-12">

      {/* Brand */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 bg-white flex items-center justify-center rounded-sm">
            <span className="text-[#1e3a5f] font-bold text-lg">P</span>
          </div>
          <span className="font-bold text-xl tracking-tight">
            POLARSTAR
          </span>
        </div>

        <p className="text-white/70 leading-relaxed">
          Bathroom fittings, plumbing materials, tiles, and multi-brand
          sanitary products for retail and wholesale buyers.
        </p>

        {/* Social */}
        <div className="flex gap-4 mt-6">
          <a href="#" className="hover:text-[#0ea5a4] transition">
            {/* Facebook */}
            <svg width="24" height="24" fill="none">
              <circle cx="12" cy="12" r="11.5" stroke="currentColor" />
              <path
                d="M13.5 8H15V5.5H13.5C11.57 5.5 10 7.07 10 9V11H8V13.5H10V19H12.5V13.5H14.5L15 11H12.5V9C12.5 8.45 12.95 8 13.5 8Z"
                fill="currentColor"
              />
            </svg>
          </a>

          <a href="#" className="hover:text-[#0ea5a4] transition">
            {/* Instagram */}
            <svg width="24" height="24" fill="none">
              <circle cx="12" cy="12" r="11.5" stroke="currentColor" />
              <rect x="7" y="7" width="10" height="10" rx="3" stroke="currentColor" />
              <circle cx="12" cy="12" r="2.5" stroke="currentColor" />
              <circle cx="15.5" cy="8.5" r="0.8" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="font-bold mb-6 text-white">Quick Links</h3>
        <ul className="space-y-3 text-white/70">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollTo(item.id)}
                className="hover:text-[#0ea5a4] transition"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Brands */}
      <div>
        <h3 className="font-bold mb-6 text-white">Top Brands</h3>
        <ul className="space-y-3 text-white/70">
          {brands.slice(0, 6).map((brand) => (
            <li key={brand} className="hover:text-[#0ea5a4] transition cursor-pointer">
              {brand}
            </li>
          ))}
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 className="font-bold mb-6 text-white">Contact</h3>

        <ul className="space-y-4 text-white/70">
          <li>
            <a
              href={`tel:${phoneHref}`}
              className="hover:text-[#0ea5a4] transition block"
            >
              📞 {phoneDisplay}
            </a>
          </li>

          <li>
            <a
              href="mailto:sales@polarstar.com"
              className="hover:text-[#0ea5a4] transition block"
            >
              📧 sales@polarstar.com
            </a>
          </li>

          <li className="text-sm leading-relaxed">
            📍 {shopAddress}
          </li>

          {/* CTA */}
          <li>
            <a
              href={whatsappHref}
              target="_blank"
              className="inline-block mt-2 bg-[#25D366] text-white px-4 py-2 rounded-sm text-sm hover:bg-[#1ebe5d] transition"
            >
              Chat on WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </div>

    {/* Bottom */}
    <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
      <p>
        © {new Date().getFullYear()} Polarstar. All rights reserved.
      </p>

      <p className="text-center">
        Complete Bathroom & Plumbing Solutions Under One Roof
      </p>
    </div>
  </div>
</footer>
    </div>
  );
}
