import { type ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
    padding?: "none" | "sm" | "md" | "lg";
    hover?: boolean;
}

const paddingStyles = {
    none: "",
    sm: "p-3",
    md: "p-4",
    lg: "p-5",
};

function Card({
    children,
    className = "",
    onClick,
    padding = "md",
    hover = false,
}: CardProps) {
    const Component = onClick ? "button" : "div";

    return (
        <Component
            onClick={onClick}
            className={`
        bg-white rounded-2xl shadow-xs border border-surface-100
        transition-all duration-150
        ${paddingStyles[padding]}
        ${hover ? "hover:shadow-md hover:-translate-y-0.5 active:translate-y-0" : ""}
        ${onClick ? "cursor-pointer w-full text-left" : ""}
        ${className}
      `}
        >
            {children}
        </Component>
    );
}

interface CardImageProps {
    src: string;
    alt: string;
    aspectRatio?: "square" | "video" | "wide";
    className?: string;
}

function CardImage({ src, alt, aspectRatio = "video", className = "" }: CardImageProps) {
    const ratioStyles = {
        square: "aspect-square",
        video: "aspect-video",
        wide: "aspect-[2/1]",
    };

    return (
        <div className={`relative overflow-hidden rounded-t-2xl ${ratioStyles[aspectRatio]} ${className}`}>
            <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
                loading="lazy"
            />
        </div>
    );
}

export { Card, CardImage, type CardProps };
