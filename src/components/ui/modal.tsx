"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    size?: "sm" | "md" | "lg" | "full";
}

function Modal({ isOpen, onClose, title, children, size = "md" }: ModalProps) {
    const overlayRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    // Close on escape
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const sizeStyles = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        full: "max-w-full mx-0",
    };

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
            onClick={(e) => {
                if (e.target === overlayRef.current) onClose();
            }}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 animate-fade-in" />

            {/* Content — Bottom sheet on mobile, centered on desktop */}
            <div
                ref={contentRef}
                className={`
          relative z-10 bg-white w-full
          rounded-t-3xl md:rounded-2xl
          shadow-xl overflow-hidden
          animate-slide-up md:animate-scale-in
          max-h-[90vh] flex flex-col
          md:mx-4 ${sizeStyles[size]}
        `}
                style={{
                    animation: "slide-in-bottom 0.3s ease-out",
                }}
            >
                {/* Handle bar (mobile) */}
                <div className="flex justify-center pt-3 pb-0 md:hidden">
                    <div className="w-10 h-1 rounded-full bg-surface-300" />
                </div>

                {/* Header */}
                {title && (
                    <div className="flex items-center justify-between px-5 py-4 border-b border-surface-100">
                        <h3 className="text-lg font-bold text-surface-900">{title}</h3>
                        <button
                            onClick={onClose}
                            className="p-2 -mr-2 text-surface-400 hover:text-surface-600 hover:bg-surface-100 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                )}

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-5 py-4 overscroll-contain">
                    {children}
                </div>
            </div>
        </div>
    );
}

export { Modal, type ModalProps };
