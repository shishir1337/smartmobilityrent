"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    CreditCard,
    Truck,
    BarChart3,
    Settings,
    Menu,
    X,
    ChevronRight,
    LogOut,
    ShoppingBag,
    Map,
} from "lucide-react";

const adminNavItems = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/bookings", icon: ShoppingCart, label: "Bookings" },
    { href: "/admin/products", icon: Package, label: "Products" },
    { href: "/admin/deliveries", icon: Map, label: "Deliveries" },
    { href: "/admin/customers", icon: Users, label: "Customers" },
    { href: "/admin/payments", icon: CreditCard, label: "Payments" },
    { href: "/admin/micro-sales", icon: ShoppingBag, label: "Micro Sales" },
    { href: "/admin/reports", icon: BarChart3, label: "Reports" },
    { href: "/admin/settings", icon: Settings, label: "Settings" },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-surface-50">
            {/* ==========================================
          Mobile Header
          ========================================== */}
            <header className="sticky top-0 z-40 bg-white border-b border-surface-100 lg:hidden">
                <div className="flex items-center justify-between px-4 h-14">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="p-2 -ml-2 text-surface-600 hover:bg-surface-100 rounded-lg min-h-0"
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
                            <span className="text-white font-bold text-xs">A</span>
                        </div>
                        <span className="font-bold text-surface-900">Admin</span>
                    </div>
                    <div className="w-9" /> {/* Spacer */}
                </div>
            </header>

            {/* ==========================================
          Sidebar — Mobile Overlay + Desktop Fixed
          ========================================== */}
            {/* Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-50 bg-black/50 lg:hidden animate-fade-in"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`
          fixed top-0 left-0 bottom-0 z-50 w-72 bg-white border-r border-surface-100
          transform transition-transform duration-300 ease-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:z-30
        `}
            >
                {/* Sidebar header */}
                <div className="flex items-center justify-between px-5 h-16 border-b border-surface-100">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-sm">
                            <span className="text-white font-bold text-sm">A</span>
                        </div>
                        <div>
                            <span className="text-base font-bold text-surface-900">Smart Mobility</span>
                            <p className="text-[10px] text-surface-400 -mt-0.5">Admin Panel</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="p-2 text-surface-400 hover:text-surface-600 lg:hidden min-h-0"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Nav items */}
                <nav className="p-3 space-y-0.5 flex-1 overflow-y-auto">
                    {adminNavItems.map(({ href, icon: Icon, label }) => {
                        const isActive =
                            href === "/admin"
                                ? pathname === "/admin"
                                : pathname.startsWith(href);

                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setSidebarOpen(false)}
                                className={`
                  flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium
                  transition-all duration-150 min-h-0
                  ${isActive
                                        ? "bg-primary-50 text-primary-700 font-semibold"
                                        : "text-surface-600 hover:bg-surface-50 hover:text-surface-800"
                                    }
                `}
                            >
                                <Icon
                                    className={`w-[18px] h-[18px] ${isActive ? "text-primary-600" : "text-surface-400"
                                        }`}
                                />
                                {label}
                                {isActive && (
                                    <ChevronRight className="w-4 h-4 ml-auto text-primary-400" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom */}
                <div className="p-3 border-t border-surface-100">
                    <button className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-surface-500 hover:bg-surface-50 w-full min-h-0">
                        <LogOut className="w-[18px] h-[18px]" />
                        Log Out
                    </button>
                </div>
            </aside>

            {/* ==========================================
          Main Content
          ========================================== */}
            <main className="lg:ml-72 min-h-screen">
                {children}
            </main>
        </div>
    );
}
