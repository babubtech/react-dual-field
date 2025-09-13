import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import postcss from "rollup-plugin-postcss";
import dts from "rollup-plugin-dts";
export default [{
  input: "src/index.ts",
  output: [
    { file: "dist/index.cjs.js", format: "cjs", exports: "named" },
    { file: "dist/index.esm.js", format: "esm" }
  ],
  plugins: [
    resolve({
      extensions: [".js", ".ts", ".tsx"], // 👈 add this
    }), 
    commonjs(),
    typescript({ tsconfig: "./tsconfig.json" }), 
    postcss()
  ],
  external: ["react", "react-dom",
    "react/jsx-runtime",        // 👈 add this
    "react/jsx-dev-runtime"     // 👈 add this
  ]
  },
  {
    input: "src/index.ts",
    output: { file: "dist/index.d.ts", format: "es" },
    plugins: [
      dts({
        // This will ignore all CSS imports in dts build
        compilerOptions: {
          skipLibCheck: true
        }
      })
    ],
    external: [/\.css$/] // <-- Add this line
  }
];
