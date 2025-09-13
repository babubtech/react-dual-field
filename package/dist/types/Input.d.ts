import React from "react";
interface DualInputProps {
    label?: string;
    nameEn: string;
    nameAr: string;
    valueEn: string;
    valueAr: string;
    onChange: (field: "en" | "ar", value: string) => void;
}
export declare const DualInput: React.FC<DualInputProps>;
export {};
