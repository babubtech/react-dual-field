import React, { useState } from "react";
import { DualInput, DualSelect } from "react-dual-field";

const options = [
  { value: "option1", label: "Option 1", labelAr: "الخيار 1" },
  { value: "option2", label: "Option 2", labelAr: "الخيار 2" },
  { value: "option3", label: "Option 3", labelAr: "الخيار 3" },
];

const optionsList = [
  { value: "opt1", label: "Option 1" },
  { value: "opt2", label: "Option 2" },
  { value: "opt3", label: "Option 3" },
];

const languages = [
  { code: "En", name: "English" },
  { code: "Ar", name: "Arabic" },
];


export default function App() {

  const [english, setEnglish] = useState("");
  const [arabic, setArabic] = useState("");
  const [category, setCategory] = useState<{ en: any; ar: any }>({ en: null, ar: null });
  const [tags, setTags] = useState<{ en: any; ar: any }>({ en: [], ar: [] });

  const [values, setValues] = useState({
    nameEn: "",
    nameAr: "",
    descEn: "",
    descAr: "",
    catEn: "",
    catAr: ""
  });

  const handleChange = (field: "en" | "ar", key: string, value: string) => {
    setValues((prev) => ({
      ...prev,
      [key + (field === "en" ? "En" : "Ar")]: value
    }));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Dual Form Demo</h2>

        <DualInput
          label="Item name"
          required
          englishValue={english}
          arabicValue={arabic}
          onEnglishChange={setEnglish}
          onArabicChange={setArabic}
          englishPlaceholder={"Type in English"}
          arabicPlaceholder={"Type in Tamil"}
          englishDir="ltr"
          arabicDir="ltr"
          englishTag="En"
          arabicTag="Ta"
        />

        <DualSelect
          label="Category"
          required
          options={options}
          isMulti={false}
          value={category}
          onChange={setCategory}
        />

        {/* Multi Select */}
        <DualSelect
          label="Tags"
          options={options}
          isMulti={true}
          value={tags}
          onChange={setTags}
        />


      <pre>{JSON.stringify(values, null, 2)}</pre>
    </div>
  );
}
