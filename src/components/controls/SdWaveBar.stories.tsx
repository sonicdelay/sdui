import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";
import SdWaveBar from "./SdWaveBar";

const meta = {
  title: "Controls/SdWaveBar",
  component: SdWaveBar,
  tags: ["autodocs"],
  args: {
    value: { sin: 0 },
    config: { title: "Level", source: "sin" },
    onChange: fn()
  }
} satisfies Meta<typeof SdWaveBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Level")).toBeInTheDocument();
    await expect(canvasElement.querySelector(".sd-wavebar__fill")).toHaveAttribute(
      "style",
      expect.stringContaining("width: 50%")
    );
  }
};
