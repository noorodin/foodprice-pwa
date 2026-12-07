import type { StorybookConfig } from "@storybook/nextjs-vite"

const config: StorybookConfig = {
  stories: ["../common/components/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y"],
  framework: "@storybook/nextjs-vite",
  viteFinal: async (config) => ({
    ...config,
    server: {
      ...config.server,
      proxy: {
        ...config.server?.proxy,
        "/api": {
          target: process.env.STORYBOOK_API_URL ?? "http://localhost:3000",
          changeOrigin: true,
        },
      },
    },
  }),
}

export default config
