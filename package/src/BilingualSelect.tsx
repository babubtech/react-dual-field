import React from "react";
import Select from "react-select";
import "./BilingualSelect.css";

type Option = {
  value: string;
  label: string;
  labelAr: string;
};

interface BilingualSelectProps {
  label: string;
  required?: boolean;
  options: Option[];
  isMulti?: boolean;
  value: { en: any; ar: any };
  onChange: (val: { en: any; ar: any }) => void;
}

const BilingualSelect: React.FC<BilingualSelectProps> = ({
  label,
  required = false,
  options,
  isMulti = false,
  value,
  onChange,
}) => {
  return (
    <div className="bilingual-select">
      <label className="field-label">
        {label} {required && "*"}
      </label>

      <div className="select-wrapper">
        {/* English Select */}
        <div className="lang-label-en">En</div>
        <Select
          isMulti={isMulti}
          options={options.map((o) => ({ value: o.value, label: o.label }))}
          value={value.en}
          onChange={(val) => onChange({ ...value, en: val })}
          placeholder="Select in English"
          className="select-box"
          styles={{
                control: (base, state) => ({
                    ...base,
                    border: "0px",
                    borderRadius: "8px",          // remove border
                    boxShadow: "none",      // remove focus shadow
                    "&:hover": {
                        border: "0px",        // no border on hover
                    },
                }),
                valueContainer: (base) => ({
                    ...base,
                    fontSize: "14px",
                    paddingLeft: "42px", // 👈 parent container padding
                }),
                menu: (base) => ({
                    ...base,
                    zIndex: 9999,
                }),
                input: (base) => ({
                    ...base,
                    fontSize: "14px",  // align placeholder to right
                }),
                placeholder: (base) => ({
                    ...base,
                    fontSize: "14px",  // 👈 change only placeholder size
                    color: "#888",     // optional: change placeholder color
                }),
                option: (base) => ({
                    ...base,
                    fontSize: "14px",   // 👈 change dropdown option size
                    padding: "8px 12px" // optional: adjust spacing
                }),
            }}
        />
        <div className="divider" />
        {/* Arabic Select */}
        <Select
          isMulti={isMulti}
          options={options.map((o) => ({ value: o.value, label: o.labelAr }))}
          value={value.ar}
          onChange={(val) => onChange({ ...value, ar: val })}
          placeholder="حدد بالعربية"
          className="select-box rtl"
          styles={{
                control: (base, state) => ({
                    ...base,
                    border: "0px",
                    borderRadius: "8px",          // remove border
                    boxShadow: "none",      // remove focus shadow
                    "&:hover": {
                        border: "0px",        // no border on hover
                    },
                }),
                valueContainer: (base) => ({
                    ...base,
                    fontSize: "14px",
                    paddingRight: "42px", // 👈 parent container padding
                }),
                input: (base) => ({
                    ...base,
                    fontSize: "14px",  // align placeholder to right
                }),
                menu: (base) => ({
                    ...base,
                    zIndex: 9999,
                }),
            }}
        />
        <div className="lang-label-ar">Ar</div>
      </div>
    </div>
  );
};
    
export default BilingualSelect;
