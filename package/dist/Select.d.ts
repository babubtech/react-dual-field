import React from "react";
interface DualSelectProps {
    label?: string;
    nameEn: string;
    nameAr: string;
    valueEn: string;
    valueAr: string;
    options: {
        en: string;
        ar: string;
        value: string;
    }[];
    onChange: (field: "en" | "ar", value: string) => void;
}
export declare const DualSelect: React.FC<DualSelectProps>;
export {};
