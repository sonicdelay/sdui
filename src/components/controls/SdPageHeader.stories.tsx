import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";
import SdPageHeader from "./SdPageHeader";

const meta = {
  title: "Controls/SdPageHeader",
  component: SdPageHeader,
  tags: ["autodocs"],
  args: {
    value: "Overview",
    config: { subtitle: "Live signal dashboard" },
    onChange: fn()
  }
} satisfies Meta<typeof SdPageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "Overview" })
    ).toBeInTheDocument();
    await expect(canvas.getByText("Live signal dashboard")).toBeInTheDocument();
  }
};
