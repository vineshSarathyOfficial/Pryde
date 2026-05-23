import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

import unusedImports from "eslint-plugin-unused-imports";
import tailwindcss from "eslint-plugin-tailwindcss";

const __filename = fileURLToPath(import.meta.url);

const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "public/**",
      "prisma/migrations/**",
      "prisma/src/app/generated/**",
      "src/app/generated/**",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  {
    plugins: {
      "unused-imports": unusedImports,
      tailwindcss,
    },

    settings: {
      tailwindcss: {
        config: join(__dirname, "src/app/globals.css"),
      },
    },

    rules: {
      /*
       * REACT
       */
      "react/no-unescaped-entities": "off",

      "react/no-children-prop": "off",

      /*
       * NEXT
       */
      "@next/next/no-page-custom-font": "off",

      "@next/next/no-img-element": "off",

      /*
       * TYPESCRIPT
       */
      "@typescript-eslint/no-explicit-any": "off",

      "@typescript-eslint/no-unused-vars": "off",

      /*
       * HOOKS
       */
      "react-hooks/exhaustive-deps": "off",

      /*
       * ACCESSIBILITY
       */
      "jsx-a11y/alt-text": "off",

      /*
       * UNUSED IMPORTS
       */
      "unused-imports/no-unused-imports": "error",

      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],

      /*
       * TAILWIND
       */
      "tailwindcss/classnames-order": "warn",

      "tailwindcss/no-custom-classname": "off",
    },
  },
];

export default eslintConfig;
