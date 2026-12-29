import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/components/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-vitest"],
  framework: {
    name: "@storybook/react-vite",
    options: {}
  },
  viteFinal: async (viteConfig) => {
    // Storybook 11's own preview runtime (React + Storybook + addon-docs) is a
    // single ~1.2 MB framework bundle; splitting its internals introduces
    // circular chunks. The library and demo builds keep Vite's 500 kB default.
    return {
      ...viteConfig,
      build: {
        ...viteConfig.build,
        chunkSizeWarningLimit: 1250
      }
    };
  }
};

export default config;
