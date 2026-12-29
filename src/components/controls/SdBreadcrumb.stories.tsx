import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdBreadcrumb from "./SdBreadcrumb";

const meta = {
  title: "Controls/SdBreadcrumb",
  component: SdBreadcrumb,
  tags: ["autodocs"],
  args: {
    value: [
      { id: "home", label: "Home" },
      { id: "docs", label: "Docs" },
      { id: "components", label: "Components" }
    ],
    onChange: fn()
  }
} satisfies Meta<typeof SdBreadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Home")).toBeInTheDocument();
    await userEvent.click(canvas.getByText("Docs"));
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "select",
      payload: { item: { id: "docs", label: "Docs" } }
    });
  }
};
