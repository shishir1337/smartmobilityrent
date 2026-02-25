"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X, ArrowLeft, Clock, TrendingUp } from "lucide-react";

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

const popularSearches = [
    "Wheelchair",
    "Baby stroller",
    "Hospital bed",
    "Baby cot",
    "Oxygen concentrator",
    "Electronics",
];

const recentSearches = [
    "Manual wheelchair",
    "Baby gear combo",
];

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [query, setQuery] = useState("");

    useEffect(() => {
        if (isOpen) {
            // Small delay to wait for animation
            const timer = setTimeout(() => inputRef.current?.focus(), 100);
            document.body.style.overflow = "hidden";
            return () => {
                clearTimeout(timer);
                document.body.style.overflow = "";
            };
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSearch = (searchQuery: string) => {
        // TODO: Navigate to search results page
        console.log("Search:", searchQuery);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 bg-white animate-fade-in">
            <div className="pt-safe">
                {/* Search header */}
                <div className="flex items-center gap-3 px-4 h-14 border-b border-surface-100">
                    <button
                        onClick={onClose}
                        className="p-2 -ml-2 text-surface-600 hover:text-surface-900 rounded-full min-h-0"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>

                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && query.trim()) {
                                    handleSearch(query.trim());
                                }
                            }}
                            placeholder="Search products, categories..."
                            className="w-full pl-9 pr-9 py-2.5 text-base bg-surface-100 rounded-xl 
                        border-0 focus:outline-none focus:ring-2 focus:ring-primary-500/30
                        placeholder:text-surface-400 min-h-0"
                        />
                        {query && (
                            <button
                                onClick={() => {
                                    setQuery("");
                                    inputRef.current?.focus();
                                }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-surface-400 hover:text-surface-600 min-h-0"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Search content */}
                <div className="px-4 py-5 overflow-y-auto max-h-[calc(100vh-56px)]">
                    {/* Recent Searches */}
                    {recentSearches.length > 0 && !query && (
                        <div className="mb-6">
                            <h3 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-3">
                                Recent
                            </h3>
                            <div className="space-y-1">
                                {recentSearches.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => handleSearch(item)}
                                        className="flex items-center gap-3 w-full px-3 py-2.5 text-left rounded-xl hover:bg-surface-50 transition-colors min-h-0"
                                    >
                                        <Clock className="w-4 h-4 text-surface-400 shrink-0" />
                                        <span className="text-sm text-surface-700">{item}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Popular Searches */}
                    {!query && (
                        <div>
                            <h3 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-3">
                                Popular
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {popularSearches.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => handleSearch(item)}
                                        className="flex items-center gap-1.5 px-3 py-2 bg-surface-100 hover:bg-surface-200 
                              rounded-full text-sm text-surface-700 transition-colors min-h-0"
                                    >
                                        <TrendingUp className="w-3 h-3 text-surface-400" />
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
