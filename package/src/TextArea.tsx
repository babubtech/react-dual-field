import React from "react";

interface DualTextAreaProps {
  label?: string;
  nameEn: string;
  nameAr: string;
  valueEn: string;
  valueAr: string;
  onChange: (field: "en" | "ar", value: string) => void;
}

export const DualTextArea: React.FC<DualTextAreaProps> = ({
  label,
  nameEn,
  nameAr,
  valueEn,
  valueAr,
  onChange
}) => {
  return (
    <div style={{ display: "flex", gap: "1rem" }}>
      {label && <label>{label}</label>}
      <textarea
        name={nameEn}
        value={valueEn}
        placeholder="English"
        onChange={(e) => onChange("en", e.target.value)}
      />
      <textarea
        dir="rtl"
        name={nameAr}
        value={valueAr}
        placeholder="Arabic"
        onChange={(e) => onChange("ar", e.target.value)}
      />
    </div>
  );
};
