import React from "react";
import "./DualInput.css";
interface DualInputProps {
    label: string;
    required?: boolean;
    englishPlaceholder?: string;
    arabicPlaceholder?: string;
    englishValue: string;
    arabicValue: string;
    onEnglishChange: (val: string) => void;
    onArabicChange: (val: string) => void;
    englishError?: string;
    arabicError?: string;
    englishDir?: "ltr" | "rtl";
    arabicDir?: "ltr" | "rtl";
    englishTag?: string;
    arabicTag?: string;
}
export declare const DualInput: React.FC<DualInputProps>;
export {};
