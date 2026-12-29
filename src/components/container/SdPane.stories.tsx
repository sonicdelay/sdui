import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";
import SdPane from "./SdPane";

const meta = {
  title: "Container/SdPane",
  component: SdPane,
  tags: ["autodocs"],
  args: {
    value: "Sidebar",
    onChange: fn()
  }
} satisfies Meta<typeof SdPane>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Sidebar")).toBeInTheDocument();
    await expect(canvasElement.querySelector(".sd-pane")).toBeInTheDocument();
  }
};
