import React, { useState } from "react";
import Select, { SingleValue } from "react-select";
import "./MultiLangInput.css";

type Language = {
  code: string; // e.g., "En", "Ar"
  name: string; // e.g., "English", "Arabic"
};

type Option = {
  value: string;
  label: string;
};

type ValuesState = {
  [langCode: string]: {
    text: string;
    select: Option | null;
  };
};

interface MultiLangInputProps {
  label: string;
  required?: boolean;
  languages: Language[];
  options: Option[];
  onChange?: (values: ValuesState) => void;
}

const MultiLangInput: React.FC<MultiLangInputProps> = ({
  label,
  required,
  languages,
  options,
  onChange,
}) => {
  const [values, setValues] = useState<ValuesState>(
    languages.reduce((acc, lang) => {
      acc[lang.code] = { text: "", select: null };
      return acc;
    }, {} as ValuesState)
  );

  const handleTextChange = (lang: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const newValues: ValuesState = {
      ...values,
      [lang]: { ...values[lang], text: e.target.value },
    };
    setValues(newValues);
    onChange?.(newValues);
  };

  const handleSelectChange = (lang: string, option: SingleValue<Option>) => {
    const newValues: ValuesState = {
      ...values,
      [lang]: { ...values[lang], select: option },
    };
    setValues(newValues);
    onChange?.(newValues);
  };

  const clearValue = (lang: string) => {
    const newValues: ValuesState = {
      ...values,
      [lang]: { text: "", select: null },
    };
    setValues(newValues);
    onChange?.(newValues);
  };

  return (
    <div className="multi-lang-input">
      <label className="ml-label">
        {label} {required && <span className="ml-required">*</span>}
      </label>

      {languages.map((lang) => (
        <div key={lang.code} className="ml-input-wrapper">
          <span className="ml-lang-tag">{lang.code}</span>

          <div className="ml-select">
            <Select<Option, false>
              value={values[lang.code].select}
              onChange={(opt) => handleSelectChange(lang.code, opt)}
              options={options}
              placeholder="Select..."
              isClearable
            />
          </div>

          {(values[lang.code].text || values[lang.code].select) && (
            <button
              type="button"
              className="ml-clear-btn"
              onClick={() => clearValue(lang.code)}
            >
              ×
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default MultiLangInput;
