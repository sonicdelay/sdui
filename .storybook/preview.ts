import type { Preview } from "@storybook/react-vite";
import "../src/stylesheets/tailwind.css";
import "../src/stylesheets/main.scss";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Color theme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" }
        ],
        dynamicTitle: true
      }
    }
  },
  initialGlobals: {
    theme: "light"
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme ?? "light";
      document.documentElement.classList.toggle("dark", theme === "dark");
      return Story();
    }
  ],
  parameters: {
    layout: "padded",
    controls: { expanded: true }
  },
  tags: ["test"]
};

export default preview;
