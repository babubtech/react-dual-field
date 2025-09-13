import React from "react";

interface DualSelectProps {
  label?: string;
  nameEn: string;
  nameAr: string;
  valueEn: string;
  valueAr: string;
  options: { en: string; ar: string; value: string }[];
  onChange: (field: "en" | "ar", value: string) => void;
}

export const DualSelect: React.FC<DualSelectProps> = ({
  label,
  nameEn,
  nameAr,
  valueEn,
  valueAr,
  options,
  onChange
}) => {
  return (
    <div style={{ display: "flex", gap: "1rem" }}>
      {label && <label>{label}</label>}
      <select
        name={nameEn}
        value={valueEn}
        onChange={(e) => onChange("en", e.target.value)}
      >
        <option value="">Select (EN)</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.en}</option>
        ))}
      </select>

      <select
        dir="rtl"
        name={nameAr}
        value={valueAr}
        onChange={(e) => onChange("ar", e.target.value)}
      >
        <option value="">اختر (AR)</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.ar}</option>
        ))}
      </select>
    </div>
  );
};
