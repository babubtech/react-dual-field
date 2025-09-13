# react-dual-field

A set of bilingual/multilingual React input components for forms, supporting English and Arabic (or any languages).  
Includes: `DualInput`, `DualSelect`, and more.

![Demo of react-dual-field](https://i.postimg.cc/1RvnqSmY/Screenshot-2025-08-26-at-4-22-36-PM.png)

---

## Installation

```sh
npm install react-dual-field
```

---

## Components

### 1. DualInput

A simple dual-language text input.

```tsx
import { DualInput } from "react-dual-field";

<DualInput
  label="Item name"
  required
  englishValue={english}
  arabicValue={arabic}
  onEnglishChange={setEnglish}
  onArabicChange={setArabic}
  englishError={englishError}      // Show error message for English input
  arabicError={arabicError}        // Show error message for Arabic input
  englishDir="ltr"                 // Set text direction for English input
  arabicDir="rtl"                  // Set text direction for Arabic input
/>
```

**Props:**
- `label` (string): Field label
- `required` (boolean): Show required indicator
- `englishValue` (string): Value for English input
- `arabicValue` (string): Value for Arabic input
- `onEnglishChange` (fn): Callback for English input change
- `onArabicChange` (fn): Callback for Arabic input change
- `englishError` (string): Error message for English input
- `arabicError` (string): Error message for Arabic input
- `englishDir` (`"ltr"` | `"rtl"`): Text direction for English input (default: `"ltr"`)
- `arabicDir` (`"ltr"` | `"rtl"`): Text direction for Arabic input (default: `"rtl"`)

Error messages will be displayed below each input if provided.

---

### 2. DualSelect

A select/dropdown for English and Arabic options.

```tsx
import { DualSelect } from "react-dual-field";

const options = [
  { value: "option1", label: "Option 1", labelAr: "الخيار 1" },
  // ...
];

<DualSelect
  label="Category"
  required
  options={options}
  isMulti={false}
  value={category}
  onChange={setCategory}
/>
```

**Props:**
- `label` (string): Field label
- `required` (boolean): Show required indicator
- `options` (array): Array of `{ value, label, labelAr }`
- `isMulti` (boolean): Multi-select mode
- `value` (object): `{ en, ar }` selected values
- `onChange` (fn): Callback with `{ en, ar }`

---

## Example Usage

See [`example/src/App.tsx`](example/src/App.tsx) for a full demo.

---

## Styling

- Components include default CSS.
- You can override styles by importing your own CSS or using Tailwind classes.

---

## Development

- Build: `npm run build`
- Dev (auto-build on changes): `npm run dev` (uses nodemon + rollup)
- Type definitions are generated automatically.

---

## License

MIT
