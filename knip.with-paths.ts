import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: ["src/main.ts"],
  project: ["src/**/*.ts"],
  paths: {
    "@app/*": ["src/*"],
  },
};

export default config;
