import React from "react";
interface DualTextAreaProps {
    label?: string;
    nameEn: string;
    nameAr: string;
    valueEn: string;
    valueAr: string;
    onChange: (field: "en" | "ar", value: string) => void;
}
export declare const DualTextArea: React.FC<DualTextAreaProps>;
export {};
