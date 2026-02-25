"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plane, Hotel, Home, MapPin } from "lucide-react";

export default function ProductDetailPage() {
    const [selectedDuration, setSelectedDuration] = useState("daily");
    const [selectedPickup, setSelectedPickup] = useState("airport");

    return (
        <div className="min-h-screen bg-surface-50 pb-32 md:pb-16 font-sans">
            <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-12">
                {/* Back Link */}
                <Link href="/categories" className="inline-flex items-center text-sm font-semibold text-surface-500 hover:text-[#00479A] mb-6 md:mb-10 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-1.5" />
                    Back to Categories
                </Link>

                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-surface-200 overflow-hidden flex flex-col md:flex-row">
                    {/* Left: Product Image */}
                    <div className="w-full md:w-1/2 bg-surface-50/50 flex flex-col items-center justify-center p-8 md:p-16 border-b md:border-b-0 md:border-r border-surface-100">
                        <div className="relative w-full aspect-square max-w-[400px]">
                            <Image
                                src="https://i.imgur.com/39hN7hG.png"
                                alt="Foldable Wheelchair"
                                fill
                                className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                                priority
                            />
                        </div>
                    </div>

                    {/* Right: Product Details & Booking */}
                    <div className="w-full md:w-1/2 p-6 md:p-10 lg:p-14 flex flex-col">
                        <div className="mb-3 flex items-center gap-1.5 text-[11px] font-extrabold text-[#FF7500] uppercase tracking-widest">
                            <MapPin className="w-3.5 h-3.5" /> Mobility
                        </div>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#00479A] mb-4 tracking-tight leading-tight">
                            Premium Foldable Wheelchair
                        </h1>
                        <p className="text-sm md:text-base text-surface-500 font-medium leading-relaxed mb-8">
                            Lightweight, highly durable folding wheelchair ideal for travel and temporary recovery needs. Fits easily in car trunks and hotel rooms.
                        </p>

                        {/* Pricing Grid */}
                        <div className="mb-8">
                            <h3 className="text-xs md:text-sm font-bold text-surface-900 mb-3 uppercase tracking-wider">
                                Select Rental Duration
                            </h3>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                {[
                                    { id: 'hourly', label: 'Hourly', price: '30' },
                                    { id: 'daily', label: 'Daily', price: '80' },
                                    { id: 'weekly', label: 'Weekly', price: '300' },
                                    { id: 'monthly', label: 'Monthly', price: '900' },
                                ].map((dur) => (
                                    <button
                                        key={dur.id}
                                        onClick={() => setSelectedDuration(dur.id)}
                                        className={`border-2 rounded-2xl flex flex-col items-center justify-center py-4 transition-all duration-200 ${selectedDuration === dur.id ? 'border-[#00479A] bg-[#00479A]/5 shadow-sm scale-[1.02]' : 'border-surface-200 hover:border-[#00479A]/40 hover:bg-surface-50'}`}
                                    >
                                        <span className={`text-[11px] md:text-xs font-bold mb-1 uppercase tracking-wide ${selectedDuration === dur.id ? 'text-[#00479A]' : 'text-surface-500'}`}>{dur.label}</span>
                                        <span className="text-base md:text-lg font-extrabold text-surface-900">QAR {dur.price}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Pickup Locations */}
                        <div className="mb-10 md:mb-auto">
                            <h3 className="text-xs md:text-sm font-bold text-surface-900 mb-3 uppercase tracking-wider">
                                Select Delivery Location
                            </h3>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                {[
                                    { id: 'airport', icon: Plane, label: 'Airport' },
                                    { id: 'hotel', icon: Hotel, label: 'Hotel' },
                                    { id: 'home', icon: Home, label: 'Home' },
                                    { id: 'self', icon: MapPin, label: 'Self Pickup' },
                                ].map((loc) => {
                                    const Icon = loc.icon;
                                    return (
                                        <button
                                            key={loc.id}
                                            onClick={() => setSelectedPickup(loc.id)}
                                            className={`flex flex-col items-center justify-center py-4 rounded-2xl border-2 transition-all duration-200 ${selectedPickup === loc.id ? 'border-[#FF7500] bg-[#FF7500]/5 shadow-sm scale-[1.02]' : 'border-surface-200 hover:border-[#FF7500]/40 hover:bg-surface-50'}`}
                                        >
                                            <Icon className={`w-6 h-6 mb-2 ${selectedPickup === loc.id ? 'text-[#FF7500]' : 'text-surface-400'}`} />
                                            <span className={`text-[11px] font-bold ${selectedPickup === loc.id ? 'text-surface-900' : 'text-surface-600'}`}>{loc.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Booking Action Desktop */}
                        <div className="mt-8 pt-8 border-t border-surface-100 hidden md:block">
                            <div className="flex items-end justify-between mb-5">
                                <div>
                                    <span className="block text-xs font-bold text-surface-500 uppercase tracking-widest mb-1">{selectedDuration} RENTAL</span>
                                    <span className="text-3xl font-extrabold text-[#00479A]">QAR {selectedDuration === 'hourly' ? '30' : selectedDuration === 'daily' ? '80' : selectedDuration === 'weekly' ? '300' : '900'}</span>
                                </div>
                                <div className="text-right">
                                    <span className="block text-xs font-bold text-surface-500 uppercase tracking-widest mb-1">Location</span>
                                    <span className="text-sm font-extrabold text-surface-900 capitalize">{selectedPickup}</span>
                                </div>
                            </div>
                            <Link href="/booking" className="flex items-center justify-center w-full text-center bg-[#FF7500] hover:bg-[#E66900] text-white font-extrabold py-4 rounded-2xl shadow-xl shadow-[#FF7500]/20 transition-all hover:shadow-[#FF7500]/40 hover:-translate-y-0.5 active:scale-[0.98]">
                                Proceed to Booking
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile sticky bottom Booking Action */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-surface-200 z-40 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.08)]">
                <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-xs font-extrabold text-surface-500 uppercase tracking-widest">{selectedDuration} RENTAL</span>
                    <span className="text-xl font-extrabold text-[#00479A]">QAR {selectedDuration === 'hourly' ? '30' : selectedDuration === 'daily' ? '80' : selectedDuration === 'weekly' ? '300' : '900'}</span>
                </div>
                <Link href="/booking" className="block w-full text-center bg-[#FF7500] hover:bg-[#E66900] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-[#FF7500]/20 transition-colors">
                    Book Now
                </Link>
            </div>
        </div>
    );
}
