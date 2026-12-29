import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";
import SdWave from "./SdWave";

const meta = {
  title: "Controls/SdWave",
  component: SdWave,
  tags: ["autodocs"],
  args: {
    value: { sin: 0.25 },
    config: { title: "Sine", source: "sin" },
    onChange: fn()
  }
} satisfies Meta<typeof SdWave>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Sine")).toBeInTheDocument();
    await expect(canvas.getByText("0.2500")).toBeInTheDocument();
  }
};
