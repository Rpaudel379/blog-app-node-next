import js from "@eslint/js";
import { config as baseConfig } from "./base.js";

/**
 * A custom ESLint configuration for the server environment.
 *
 * @type {import("eslint").Linter.Config}
 */
export const serverConfig = [
  ...baseConfig,
  js.configs.recommended,
  {
    env: {
      node: true,
      es6: true,
    },
    parserOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
  },
  {
    overrides: [
      {
        files: ["**/__tests__/**/*"],
        env: {
          jest: true,
        },
      },
    ],
  },
];
