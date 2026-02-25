"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Accessibility,
    Baby,
    Monitor,
    Stethoscope,
    SlidersHorizontal,
    ChevronDown,
    Star,
    Clock,
    ShoppingBag,
    X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/* ========================================
   Mock Data
   ======================================== */

const allCategories = [
    { id: "all", name: "All", icon: ShoppingBag },
    { id: "wheelchair", name: "Wheelchair", icon: Accessibility },
    { id: "baby", name: "Baby Gear", icon: Baby },
    { id: "electronics", name: "Electronics", icon: Monitor },
    { id: "medical", name: "Medical", icon: Stethoscope },
];

const sortOptions = [
    { value: "popular", label: "Most Popular" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Top Rated" },
    { value: "newest", label: "Newest" },
];

const durationFilters = [
    { value: "all", label: "All" },
    { value: "hourly", label: "Hourly" },
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
];

const products = [
    {
        id: "1",
        name: "Premium Folding Wheelchair",
        category: "wheelchair",
        type: "rental",
        pricePerDay: 45,
        pricePerHour: 8,
        rating: 4.8,
        reviews: 124,
        badge: "Most Popular",
        available: true,
    },
    {
        id: "2",
        name: "Baby Travel System Combo",
        category: "baby",
        type: "rental",
        pricePerDay: 35,
        pricePerHour: 6,
        rating: 4.9,
        reviews: 89,
        badge: "Top Rated",
        available: true,
    },
    {
        id: "3",
        name: "Medical Hospital Bed",
        category: "medical",
        type: "rental",
        pricePerDay: 120,
        pricePerHour: 20,
        rating: 4.7,
        reviews: 56,
        badge: null,
        available: true,
    },
    {
        id: "4",
        name: "Portable Oxygen Concentrator",
        category: "medical",
        type: "rental",
        pricePerDay: 80,
        pricePerHour: 15,
        rating: 4.6,
        reviews: 34,
        badge: "New",
        available: true,
    },
    {
        id: "5",
        name: "Electric Wheelchair Deluxe",
        category: "wheelchair",
        type: "rental",
        pricePerDay: 75,
        pricePerHour: 12,
        rating: 4.9,
        reviews: 67,
        badge: null,
        available: true,
    },
    {
        id: "6",
        name: "Baby Cot with Mattress",
        category: "baby",
        type: "rental",
        pricePerDay: 25,
        pricePerHour: 5,
        rating: 4.5,
        reviews: 42,
        badge: null,
        available: false,
    },
    {
        id: "7",
        name: "Portable Projector 4K",
        category: "electronics",
        type: "rental",
        pricePerDay: 55,
        pricePerHour: 10,
        rating: 4.7,
        reviews: 78,
        badge: "Trending",
        available: true,
    },
    {
        id: "8",
        name: "Blood Pressure Monitor Kit",
        category: "medical",
        type: "rental",
        pricePerDay: 15,
        pricePerHour: 3,
        rating: 4.4,
        reviews: 29,
        badge: null,
        available: true,
    },
];

export default function CategoriesPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [sortBy, setSortBy] = useState("popular");
    const [showFilters, setShowFilters] = useState(false);
    const [durationFilter, setDurationFilter] = useState("all");

    const filtered = products.filter(
        (p) => activeCategory === "all" || p.category === activeCategory
    );

    return (
        <div className="min-h-screen bg-surface-50 pb-24">
            {/* ==========================================
          Category Tabs — Horizontal Scroll
          ========================================== */}
            <div className="sticky top-14 md:top-16 z-20 bg-white/90 backdrop-blur-md border-b border-surface-200 shadow-sm">
                <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto no-scrollbar px-4 md:px-8 py-3">
                    {allCategories.map(({ id, name, icon: Icon }) => (
                        <button
                            key={id}
                            onClick={() => setActiveCategory(id)}
                            className={`
                flex items-center gap-1.5 px-3.5 py-2 rounded-full whitespace-nowrap
                text-sm font-medium transition-all duration-150 min-h-0 shrink-0
                ${activeCategory === id
                                    ? "bg-[#00479A] text-white shadow-md scale-105"
                                    : "bg-surface-100 text-surface-600 hover:bg-surface-200"
                                }
              `}
                        >
                            <Icon className="w-4 h-4" />
                            {name}
                        </button>
                    ))}
                </div>
            </div>

            {/* ==========================================
          Filters Bar & Page Title
          ========================================== */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-[#00479A] tracking-tight">Our Catalog</h1>
                </div>
                <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-surface-200 shadow-sm">
                    <p className="text-sm text-surface-500 font-medium px-2">
                        <span className="font-semibold text-surface-800">{filtered.length}</span>{" "}
                        products
                    </p>
                    <div className="flex gap-2">
                        {/* Sort dropdown */}
                        <div className="relative">
                            <button
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-100 text-sm font-medium text-surface-700 hover:bg-surface-200 transition-colors min-h-0"
                                onClick={() => setShowFilters(!showFilters)}
                            >
                                <SlidersHorizontal className="w-3.5 h-3.5" />
                                Filters
                            </button>
                        </div>

                        {/* Sort */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-3 py-1.5 rounded-lg bg-surface-100 text-sm font-medium text-surface-700 border-0 appearance-none min-h-0 cursor-pointer"
                        >
                            {sortOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* ==========================================
          Filter Panel (Slide-down)
          ========================================== */}
            {showFilters && (
                <div className="max-w-7xl mx-auto px-4 md:px-8 pb-4 animate-slide-down">
                    <div className="bg-white rounded-2xl border border-surface-200 shadow-sm p-4 space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-surface-800">Rental Duration</h3>
                            <button
                                onClick={() => setShowFilters(false)}
                                className="p-1 text-surface-400 hover:text-surface-600 min-h-0"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {durationFilters.map(({ value, label }) => (
                                <button
                                    key={value}
                                    onClick={() => setDurationFilter(value)}
                                    className={`
                    px-3 py-1.5 rounded-lg text-sm font-medium min-h-0 transition-colors
                    ${durationFilter === value
                                            ? "bg-[#00479A] text-white shadow-md"
                                            : "bg-surface-50 text-surface-600 border border-surface-200 hover:border-[#00479A]/30"
                                        }
                  `}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ==========================================
          Product Grid
          ========================================== */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {filtered.map((product) => (
                        <Link
                            key={product.id}
                            href={`/products/${product.id}`}
                            className="group bg-white rounded-3xl shadow-sm border border-surface-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            {/* Image placeholder */}
                            <div className="relative aspect-square bg-surface-50 flex items-center justify-center p-4">
                                <Image src="https://i.imgur.com/39hN7hG.png" alt={product.name} fill className="object-contain mix-blend-darken scale-75 group-hover:scale-90 transition-transform duration-500 drop-shadow-sm" />
                                {product.badge && (
                                    <div className="absolute top-3 left-3">
                                        <Badge variant="primary" size="sm" className="shadow-sm">
                                            {product.badge}
                                        </Badge>
                                    </div>
                                )}
                                {!product.available && (
                                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                                        <Badge variant="danger" size="md" className="shadow-sm">
                                            Unavailable
                                        </Badge>
                                    </div>
                                )}
                            </div>

                            {/* Info */}
                            <div className="p-4">
                                <h3 className="text-sm md:text-base font-bold text-surface-900 line-clamp-2 mb-2">
                                    {product.name}
                                </h3>

                                {/* Rating */}
                                <div className="flex items-center gap-1.5 mb-3">
                                    <Star className="w-3.5 h-3.5 text-[#FF7500] fill-[#FF7500]" />
                                    <span className="text-xs md:text-sm font-semibold text-surface-700">
                                        {product.rating}
                                    </span>
                                    <span className="text-xs text-surface-400">
                                        ({product.reviews})
                                    </span>
                                </div>

                                {/* Price */}
                                <div className="flex items-end justify-between mt-2 pt-3 border-t border-surface-100">
                                    <div>
                                        <p className="text-sm md:text-lg font-extrabold text-[#00479A]">
                                            QAR {product.pricePerDay}
                                        </p>
                                        <p className="text-[10px] text-surface-500 font-medium">/day</p>
                                    </div>
                                    <Button size="sm" className="bg-[#FF7500] hover:bg-[#e66900] text-white font-bold rounded-xl shadow-md transition-colors px-3">
                                        <Clock className="w-3.5 h-3.5 md:mr-1" />
                                        <span className="hidden md:inline">Rent</span>
                                    </Button>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
