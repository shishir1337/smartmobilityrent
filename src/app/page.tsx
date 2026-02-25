"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MapPin, Calendar, Clock, Star, Search, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("Doha, Qatar");
  const [dateRange, setDateRange] = useState("20 Feb 2026 - 23 Feb 2026");
  const [pickupTime, setPickupTime] = useState("10:00");
  const [returnTime, setReturnTime] = useState("10:00");

  const handleSearch = () => {
    router.push("/categories");
  };

  const testimonials = [
    {
      id: 1,
      name: "Jenifer",
      role: "Tourist",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
      content: "The wheelchair rental was incredibly smooth and delivered directly to my hotel in Doha.",
      rating: 5,
    },
    {
      id: 2,
      name: "Adam Toffle",
      role: "Local Resident",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
      content: "Excellent quality equipment. The baby stroller looked brand new. Highly recommended!",
      rating: 5,
    },
    {
      id: 3,
      name: "Rebeca Mendez",
      role: "Business Traveler",
      avatar: "https://i.pravatar.cc/150?u=a04258a2462d826712d",
      content: "Very convenient service. Got a mobility scooter waiting for me at the airport upon arrival.",
      rating: 4,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface-50 font-sans pb-16">
      {/* Hero Banner Area */}
      <section className="relative w-full">
        {/* Premium Background Banner */}
        <div className="h-[340px] md:h-[460px] w-full bg-gradient-to-br from-[#00479A] via-[#005abf] to-[#003470] relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-[-50px] right-[-50px] w-[250px] h-[250px] rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute bottom-[-100px] left-[-20px] w-[300px] h-[300px] rounded-full bg-white/5 blur-3xl"></div>
          <div className="absolute inset-0 bg-[url('https://i.imgur.com/39hN7hG.png')] opacity-5 bg-cover bg-center mix-blend-overlay"></div>
        </div>

        {/* Hero Text */}
        <div className="absolute top-[50px] md:top-[120px] left-0 w-full px-5 md:px-12 lg:px-24 text-center md:text-right md:flex md:flex-col md:items-end">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] drop-shadow-xl tracking-tight">
            Rent easily.<br className="hidden md:block" />
            <span className="text-[#FF7500] md:ml-3 inline-block mt-2">Enjoy without limits</span>
          </h1>
          <p className="text-blue-50 mt-4 md:mt-6 text-sm md:text-xl font-medium max-w-[340px] md:max-w-2xl mx-auto md:mx-0 drop-shadow-md leading-relaxed opacity-90">
            Qatar's premier platform for premium medical, baby, and mobility equipment rentals. Delivered right to your door.
          </p>
        </div>

        {/* Floating Check Availability Form */}
        <div className="relative md:absolute md:top-[80px] md:left-8 lg:left-24 bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_20px_50px_rgba(0,35,90,0.15)] border border-white p-7 w-[92%] md:w-[420px] z-10 mx-auto mt-[-60px] md:mt-0 transition-all hover:shadow-[0_20px_60px_rgba(0,35,90,0.2)] duration-500">
          <h3 className="text-lg font-extrabold text-[#00479A] mb-5 flex items-center tracking-tight">
            <Search className="w-5 h-5 mr-2" />
            Check Availability
          </h3>

          <div className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="What are you looking for? (e.g. wheelchair)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-surface-200 rounded-xl p-3.5 text-sm text-surface-900 focus:outline-none focus:ring-2 focus:ring-[#00479A]/20 focus:border-[#00479A] transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] text-surface-500 font-bold mb-1.5 uppercase tracking-wide">Delivery Location</label>
              <div className="relative group">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FF7500] group-focus-within:text-[#00479A] transition-colors" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full border border-surface-200 rounded-xl pl-10 pr-4 py-3 text-sm text-surface-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#00479A]/20 focus:border-[#00479A] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-surface-500 font-bold mb-1.5 uppercase tracking-wide">Rental Dates</label>
              <div className="relative group">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FF7500] group-focus-within:text-[#00479A] transition-colors" />
                <input
                  type="text"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full border border-surface-200 rounded-xl pl-10 pr-4 py-3 text-sm text-surface-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#00479A]/20 focus:border-[#00479A] transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-surface-500 font-bold mb-1.5 uppercase tracking-wide">Pick up time</label>
                <div className="relative group">
                  <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FF7500] group-focus-within:text-[#00479A] transition-colors" />
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full border border-surface-200 rounded-xl pl-10 pr-2 py-3 text-sm text-surface-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#00479A]/20 focus:border-[#00479A] transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] text-surface-500 font-bold mb-1.5 uppercase tracking-wide">Return time</label>
                <div className="relative group">
                  <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FF7500] group-focus-within:text-[#00479A] transition-colors" />
                  <input
                    type="time"
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className="w-full border border-surface-200 rounded-xl pl-10 pr-2 py-3 text-sm text-surface-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#00479A]/20 focus:border-[#00479A] transition-all"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleSearch}
              className="w-full bg-[#FF7500] text-white font-extrabold text-sm py-3.5 rounded-xl mt-3 hover:bg-[#e66900] shadow-[0_4px_14px_rgba(255,117,0,0.39)] transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Find Equipment <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Grid of empty cards / Categories */}
      <section className="px-5 md:px-8 lg:px-24 mt-16 md:mt-32 max-w-7xl mx-auto w-full relative z-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#00479A] tracking-tight">Browse by Category</h2>
            <p className="text-surface-500 font-medium mt-2 text-sm md:text-base">Find the exact equipment you need for your stay in Qatar.</p>
          </div>
          <Link href="/categories" className="text-sm font-extrabold text-white bg-[#00479A] hover:bg-[#003470] px-5 py-2.5 rounded-xl flex items-center transition-colors shadow-sm w-fit">
            View All Catalog <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-8">
          {[
            {
              name: "Electric Wheelchair",
              image: "/images/electric_wheelchair.jpg"
            },
            {
              name: "Manual Wheelchair",
              image: "/images/manual_wheelchair.webp"
            },
            {
              name: "Patient Lifter",
              image: "/images/patient_lifter.avif"
            },
            {
              name: "Medical Bed",
              image: "/images/Hospital Medical Bed.png"
            },
            {
              name: "Medical Viper Mobility Scooter",
              image: "/images/Viper Medical Mobility Scooter.jpg"
            },
            {
              name: "Electric Scooter",
              image: "/images/Electric Kick Scooter.jpg"
            }
          ].map((item, i) => (
            <Link href="/categories" key={i} className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-surface-100 flex flex-col items-center justify-end hover:border-[#00479A]/30 hover:shadow-lg transition-all duration-300 bg-white">
              {/* Product Image */}
              <div className="absolute inset-0 bg-surface-50 p-4 pb-14 flex items-center justify-center transition-colors">
                <div className="relative w-full h-full">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-contain mix-blend-darken drop-shadow-sm group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Text label */}
              <div className="relative w-full bg-white border-t border-surface-100 p-3 pt-2 text-center z-10 min-h-[56px] flex items-center justify-center">
                <span className="text-[11px] md:text-sm font-extrabold text-surface-900 group-hover:text-[#00479A] transition-colors leading-tight line-clamp-2">
                  {item.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Mega Deals Section */}
      <section className="px-5 md:px-8 lg:px-24 mt-20 max-w-7xl mx-auto w-full">
        <h2 className="text-xl md:text-3xl font-extrabold text-surface-900 mb-8 flex items-center gap-2">
          <span className="text-3xl">🔥</span> Mega Deals
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-[#00479A] to-[#1d5386] rounded-3xl p-8 md:p-10 shadow-lg flex flex-col justify-center min-h-[220px] relative overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="z-10 relative">
              <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full mb-3 inline-block uppercase tracking-wider">LIMITED TIME</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4 drop-shadow-sm">
                Get 20% Off<br />Monthly Rentals
              </h3>
              <Link href="/categories" className="inline-flex items-center text-sm font-bold text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors border border-white/20">
                Claim Offer <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            {/* Decorative background circles */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute -left-12 -top-12 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:translate-x-4 transition-transform duration-700"></div>
          </div>
          <div className="bg-gradient-to-br from-[#FF7500] to-[#e66900] rounded-3xl p-8 md:p-10 shadow-lg flex flex-col justify-center min-h-[220px] relative overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="z-10 relative">
              <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full mb-3 inline-block uppercase tracking-wider">WEEKEND SPECIAL</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4 drop-shadow-sm">
                Free Airport<br />Delivery
              </h3>
              <Link href="/categories" className="inline-flex items-center text-sm font-bold text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors border border-white/20">
                Claim Offer <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            {/* Decorative background circles */}
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute -left-12 -bottom-12 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:translate-x-4 transition-transform duration-700"></div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white px-5 md:px-8 lg:px-24 py-20 mt-20 border-y border-surface-100 w-full mb-0 shadow-sm relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-surface-50 to-transparent"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#00479A] mb-3 tracking-tight">Loved by our Customers</h2>
            <p className="text-surface-500 font-medium text-lg">Real experiences from people who chose us for their journey.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-surface-50 border border-surface-100 rounded-3xl p-8 relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="absolute -top-6 right-8 text-[#FF7500]/10">
                  <span className="text-7xl font-serif">"</span>
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden mb-6 bg-white border-4 border-white shadow-sm relative z-10">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>

                <div className="flex text-[#FF7500] mb-4 relative z-10">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < t.rating ? "fill-current" : ""}`} />
                  ))}
                </div>

                <p className="text-sm text-surface-700 leading-relaxed font-medium mb-6 relative z-10 italic">
                  "{t.content}"
                </p>

                <div className="relative z-10">
                  <h4 className="text-surface-900 font-bold text-base mb-0.5">{t.name}</h4>
                  <p className="text-[11px] text-surface-500 font-semibold uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Rent CTA Container */}
      <section className="bg-[#e6f4f1] py-20 px-5 md:px-8 lg:px-24 w-full border-t border-[#c2e2dd]">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-[#c2e2dd] p-8 md:p-14 text-center relative overflow-hidden">
          {/* Decorative background shapes for CTA */}
          <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-[#00479A]/5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-[-50px] left-[-50px] w-40 h-40 bg-[#FF7500]/5 rounded-full blur-2xl"></div>

          <h2 className="text-2xl md:text-4xl font-extrabold text-[#00479A] mb-4 relative z-10">
            Ready to experience first-class service?
          </h2>
          <p className="text-surface-600 font-medium text-base md:text-lg max-w-2xl mx-auto mb-8 relative z-10">
            Join over 8,695 satisfied customers who have experienced premium equipment rentals without the hassle.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link href="/categories" className="w-full sm:w-auto bg-[#FF7500] hover:bg-[#e66900] text-white font-extrabold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2">
              Browse Equipment <ChevronRight className="w-5 h-5" />
            </Link>
            <Link href="/about" className="w-full sm:w-auto bg-surface-100 hover:bg-surface-200 text-surface-800 font-bold px-8 py-4 rounded-xl transition-colors text-center">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
