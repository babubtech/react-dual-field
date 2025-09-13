import React from "react";

interface DualInputProps {
  label?: string;
  nameEn: string;
  nameAr: string;
  valueEn: string;
  valueAr: string;
  onChange: (field: "en" | "ar", value: string) => void;
}

export const DualInput: React.FC<DualInputProps> = ({
  label,
  nameEn,
  nameAr,
  valueEn,
  valueAr,
  onChange
}) => {
  debugger;
  return (
    <div style={{ display: "flex", flexDirection: "column", marginBottom: "12px" }}>
      {label && <label>{label}</label>}
      <input
        type="text"
        name={nameEn}
        value={valueEn}
        placeholder="English"
        onChange={(e) => onChange("en", e.target.value)}
      />
      <input
        type="text"
        dir="rtl"
        name={nameAr}
        value={valueAr}
        placeholder="Arabic"
        onChange={(e) => onChange("ar", e.target.value)}
      />
    </div>
  );
};
