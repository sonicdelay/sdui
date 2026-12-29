import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";
import SdWaveValue from "./SdWaveValue";

const meta = {
  title: "Controls/SdWaveValue",
  component: SdWaveValue,
  tags: ["autodocs"],
  args: {
    value: { cos: -0.5 },
    config: { title: "Cosine", source: "cos" },
    onChange: fn()
  }
} satisfies Meta<typeof SdWaveValue>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Cosine")).toBeInTheDocument();
    await expect(canvas.getByText("-0.5000")).toBeInTheDocument();
  }
};
