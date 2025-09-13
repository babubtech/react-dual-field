# React Dual Form Workspace

A monorepo for bilingual/multilingual React form components, including a library package and an example/demo app.

---

## Project Structure

```
react-dual-field/
├── package/   # The component library (react-dual-field)
│   ├── src/   # Source code for components
│   ├── dist/  # Build output
│   └── ...    # Library config files
├── example/   # Example/demo React app using the library
│   ├── src/   # Example app source
│   └── ...    # Vite config, etc.
├── package.json   # Monorepo root config
└── .gitignore
```

---

## Getting Started

### 1. Install dependencies

From the root folder:

```sh
npm install
```

This installs dependencies for both `package` and `example` workspaces.

---

### 2. Run both library and example in development

```sh
npm run dev
```

This will:
- Start the library build/watch process in `package`
- Start the Vite dev server for the example app in `example`

---

### 3. Build the library

```sh
npm run build --workspace package
```

---

## Using the Components

### DualInput

```tsx
import { DualInput } from "react-dual-field";

<DualInput
  label="Item name"
  required
  englishValue={english}
  arabicValue={arabic}
  onEnglishChange={setEnglish}
  onArabicChange={setArabic}
  englishError={englishError}
  arabicError={arabicError}
  englishDir="ltr"
  arabicDir="rtl"
  englishTag="En"
  arabicTag="Ar"
  englishPlaceholder="Type in English"
  arabicPlaceholder="Type in Arabic"
/>
```

### MultiLangInput

```tsx
import { MultiLangInput } from "react-dual-field";

const languages = [
  { code: "En", name: "English" },
  { code: "Ar", name: "Arabic" },
];

const optionsList = [
  { value: "opt1", label: "Option 1" },
  // ...
];

<MultiLangInput
  label="Name"
  required
  languages={languages}
  options={optionsList}
  onChange={handleChange}
/>
```

---

## Development Notes

- All source code for components is in `package/src/`.
- The example app in `example/` demonstrates usage and can be modified for testing.
- Type definitions are generated automatically when building the library.
- You can add more components to the library and demo them in the example app.

---

## License

MIT