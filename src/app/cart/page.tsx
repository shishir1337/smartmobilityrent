"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Trash2,
    ShoppingBag,
    Minus,
    Plus,
    ArrowRight,
    ChevronLeft,
    Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* ========================================
   Mock Cart Data
   ======================================== */

const initialCart = [
    {
        id: "m1",
        name: "Wheelchair Cushion Gel Pad",
        price: 89,
        quantity: 1,
        category: "Accessories",
    },
    {
        id: "m2",
        name: "Baby Bottle Sterilizer",
        price: 45,
        quantity: 2,
        category: "Baby",
    },
];

export default function CartPage() {
    const [cartItems, setCartItems] = useState(initialCart);

    const updateQuantity = (id: string, delta: number) => {
        setCartItems((items) =>
            items.map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        );
    };

    const removeItem = (id: string) => {
        setCartItems((items) => items.filter((item) => item.id !== id));
    };

    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const delivery = 0; // Free delivery
    const total = subtotal + delivery;

    return (
        <div className="min-h-screen bg-surface-50 pb-48 md:pb-24">
            <div className="max-w-3xl mx-auto md:pt-8 md:px-8">
                {/* Header */}
                <div className="px-4 pt-4 pb-6 md:pb-8 flex items-center gap-4">
                    <Link
                        href="/"
                        className="p-2 -ml-2 bg-white border border-surface-200 text-surface-600 hover:bg-surface-50 rounded-full transition-colors shadow-sm"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-extrabold text-[#00479A] tracking-tight">Shopping Cart</h1>
                        <p className="text-sm font-medium text-surface-500 mt-0.5">
                            {cartItems.length} item{cartItems.length !== 1 ? "s" : ""}
                        </p>
                    </div>
                </div>

                {cartItems.length === 0 ? (
                    /* Empty state */
                    <div className="text-center py-20 px-6">
                        <div className="w-20 h-20 rounded-2xl bg-surface-100 flex items-center justify-center mx-auto mb-4">
                            <ShoppingBag className="w-10 h-10 text-surface-300" />
                        </div>
                        <h3 className="text-base font-bold text-surface-800 mb-1">
                            Your cart is empty
                        </h3>
                        <p className="text-sm text-surface-500 mb-4">
                            Browse our essentials shop to add items
                        </p>
                        <Link href="/shop">
                            <Button variant="primary" size="md">
                                Browse Shop
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Cart items */}
                        <div className="px-4 md:px-0 space-y-4">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex gap-4 p-4 bg-white rounded-3xl border border-surface-200 shadow-sm hover:shadow-md transition-shadow"
                                >
                                    {/* Image placeholder */}
                                    <div className="w-20 h-20 rounded-xl bg-surface-50 flex items-center justify-center shrink-0 relative overflow-hidden p-1">
                                        <Image src="https://i.imgur.com/39hN7hG.png" alt={item.name} fill className="object-contain mix-blend-darken scale-75" />
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs text-surface-400">{item.category}</p>
                                        <h3 className="text-sm font-semibold text-surface-900 line-clamp-1">
                                            {item.name}
                                        </h3>
                                        <p className="text-base font-bold text-primary-600 mt-1">
                                            QAR {item.price}
                                        </p>

                                        {/* Quantity / Remove */}
                                        <div className="flex items-center justify-between mt-2">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="w-7 h-7 rounded-lg border border-surface-200 flex items-center justify-center text-surface-600 hover:border-surface-400 min-h-0"
                                                >
                                                    <Minus className="w-3 h-3" />
                                                </button>
                                                <span className="text-sm font-bold w-5 text-center">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="w-7 h-7 rounded-lg border border-primary-500 bg-primary-50 flex items-center justify-center text-primary-600 hover:bg-primary-100 min-h-0"
                                                >
                                                    <Plus className="w-3 h-3" />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="p-1.5 text-surface-400 hover:text-red-500 transition-colors min-h-0"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Promo code */}
                        <div className="px-4 md:px-0 mt-6 md:mt-8">
                            <div className="flex gap-2">
                                <div className="relative flex-1">
                                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                                    <input
                                        type="text"
                                        placeholder="Promo code"
                                        className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border-2 border-surface-200 rounded-xl focus:border-primary-500 focus:outline-none min-h-0"
                                    />
                                </div>
                                <Button variant="outline" size="md" className="!px-5 min-h-0">
                                    Apply
                                </Button>
                            </div>
                        </div>
                    </>
                )}

                {/* ==========================================
          Bottom Summary & Checkout
          ========================================== */}
                {cartItems.length > 0 && (
                    <div className="fixed bottom-0 left-0 right-0 md:relative md:mt-8 z-40 bg-white md:bg-transparent border-t border-surface-200 md:border-0 md:max-w-3xl md:mx-auto md:px-8 shadow-[0_-10px_40px_rgba(0,0,0,0.06)] md:shadow-none">
                        <div className="px-4 md:px-0 py-5 md:py-0 space-y-5 pb-safe md:pb-0">
                            {/* Price summary */}
                            <div className="bg-white md:p-6 md:rounded-3xl md:border md:border-surface-200 md:shadow-sm space-y-2.5 text-sm">
                                <div className="flex justify-between items-center px-1">
                                    <span className="text-surface-500 font-medium text-base">Subtotal</span>
                                    <span className="font-bold text-surface-900 text-base">
                                        QAR {subtotal}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center px-1">
                                    <span className="text-surface-500 font-medium text-base">Delivery</span>
                                    <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-sm">FREE</span>
                                </div>
                                <hr className="border-surface-100 my-3" />
                                <div className="flex justify-between items-center px-1 pt-1 mb-4 md:mb-0">
                                    <span className="font-extrabold text-surface-900 text-lg">Total</span>
                                    <span className="font-extrabold text-[#00479A] text-2xl">
                                        QAR {total}
                                    </span>
                                </div>

                                <div className="hidden md:block pt-4">
                                    <Button
                                        className="bg-[#FF7500] hover:bg-[#E66900] text-white font-extrabold text-base py-6 rounded-2xl shadow-lg transition-transform hover:-translate-y-0.5"
                                        size="lg"
                                        fullWidth
                                    >
                                        Proceed to Checkout
                                        <ArrowRight className="w-5 h-5 ml-2" />
                                    </Button>
                                </div>
                            </div>

                            {/* Mobile Button */}
                            <div className="md:hidden">
                                <Button
                                    className="bg-[#FF7500] hover:bg-[#E66900] text-white font-bold text-base py-6 rounded-xl shadow-md"
                                    size="lg"
                                    fullWidth
                                >
                                    Checkout — QAR {total}
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
