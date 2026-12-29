import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";
import SdGauge from "./SdGauge";

const meta = {
  title: "Controls/SdGauge",
  component: SdGauge,
  tags: ["autodocs"],
  args: {
    value: { sin: 0.5 },
    config: { title: "Signal", source: "sin", min: -1, max: 1 },
    onChange: fn()
  }
} satisfies Meta<typeof SdGauge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Signal")).toBeInTheDocument();
    await expect(canvas.getByText("75%")).toBeInTheDocument();
  }
};
