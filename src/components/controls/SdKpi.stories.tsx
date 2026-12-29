import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";
import SdKpi from "./SdKpi";

const meta = {
  title: "Controls/SdKpi",
  component: SdKpi,
  tags: ["autodocs"],
  args: {
    value: 128,
    config: { label: "Requests" },
    onChange: fn()
  }
} satisfies Meta<typeof SdKpi>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Requests")).toBeInTheDocument();
    await expect(canvas.getByText("128")).toBeInTheDocument();
  }
};
