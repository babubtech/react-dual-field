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

export const DualInput: React.FC<DualInputProps> = ({
  label,
  required = false,
  englishPlaceholder = "Type in English",
  arabicPlaceholder = "Type in Arabic",
  englishValue,
  arabicValue,
  onEnglishChange,
  onArabicChange,
  englishError,
  arabicError,
  englishDir = "ltr",
  arabicDir = "rtl",
  englishTag = "En",
  arabicTag = "Ar"
}) => {
  return (
    <div className="dual-input-wrapper">
      <label className="dual-label">
        {label} {required && <span className="required">*</span>}
      </label>

      {/* English input */}
      <div className="dual-input-english-row">
        {englishDir === "ltr" ? <span className="tag">{englishTag}</span> : null}
        <input
          type="text"
          className="dual-input"
          placeholder={englishPlaceholder}
          value={englishValue}
          onChange={(e) => onEnglishChange(e.target.value)}
          dir={englishDir}
        />
        {englishDir === "rtl" ? <span className="tag">{englishTag}</span> : null}
      </div>

      {/* Arabic input */}
      <div className={"dual-input-arabic-row"}>
        {arabicDir === "ltr" ? <span className="tag">{arabicTag}</span> : null}
        <input
          type="text"
          className="dual-input"
          placeholder={arabicPlaceholder}
          value={arabicValue}
          onChange={(e) => onArabicChange(e.target.value)}
          dir={arabicDir}
        />
        {arabicDir === "rtl" ? <span className="tag">{arabicTag}</span> : null}
      </div>
      <div className="error-message">{englishError?.length > 0 ? englishError : arabicError ?? ""}</div>
  
    </div>
  );
};
