"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Home,
    LayoutGrid,
    ShoppingBag,
    Clock,
    User,
} from "lucide-react";

const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/categories", icon: LayoutGrid, label: "Categories" },
    { href: "/cart", icon: ShoppingBag, label: "Cart" },
    { href: "/dashboard/rentals", icon: Clock, label: "Rentals" },
    { href: "/dashboard/profile", icon: User, label: "Profile" },
] as const;

export function MobileNav() {
    const pathname = usePathname();

    // Hide nav on admin pages, auth pages, and pages with their own sticky bottom bars
    const hideOn = ["/admin", "/login", "/signup", "/products/", "/booking", "/dashboard/rentals/"];
    if (hideOn.some((path) => pathname.startsWith(path))) return null;

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-xl border-t border-surface-100 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            <div className="pb-safe">
                <div className="flex items-center justify-around h-16 px-2">
                    {navItems.map(({ href, icon: Icon, label }) => {
                        const isActive =
                            href === "/"
                                ? pathname === "/"
                                : pathname.startsWith(href);

                        return (
                            <Link
                                key={href}
                                href={href}
                                className={`
                  flex flex-col items-center justify-center gap-0.5
                  w-16 h-full rounded-xl transition-all duration-150
                  min-h-0
                  ${isActive
                                        ? "text-[#00479A]"
                                        : "text-surface-400 hover:text-surface-600"
                                    }
                `}
                            >
                                <div className="relative">
                                    {isActive && (
                                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-[#00479A]" />
                                    )}
                                    <Icon
                                        className={`w-5 h-5 transition-transform duration-150 ${isActive ? "scale-110" : ""
                                            }`}
                                        strokeWidth={isActive ? 2.5 : 2}
                                    />
                                    {/* Cart badge example */}
                                    {label === "Cart" && (
                                        <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-accent-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                            2
                                        </span>
                                    )}
                                </div>
                                <span
                                    className={`text-[10px] font-medium ${isActive ? "font-semibold" : ""
                                        }`}
                                >
                                    {label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
