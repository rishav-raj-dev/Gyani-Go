
"use client";

import React from "react";

interface UserAvatarProps {
    src: string;
    alt: string;
    className?: string;
}

export function UserAvatar({ src, alt, className }: UserAvatarProps) {
    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onError={(e) =>
            (e.currentTarget.src =
                "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix")
            }
        />
    );
}
