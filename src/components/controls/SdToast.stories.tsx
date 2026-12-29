import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdToast from "./SdToast";

const meta = {
  title: "Controls/SdToast",
  component: SdToast,
  tags: ["autodocs"],
  args: {
    value: { id: "t1", message: "Saved", type: "success" },
    config: { onDismiss: fn() },
    onChange: fn()
  }
} satisfies Meta<typeof SdToast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const toast = within(canvasElement).getByText("Saved");
    await expect(toast).toHaveClass("sd-toast--success");
    await userEvent.click(toast);
    await expect(args.config?.onDismiss).toHaveBeenCalledWith("t1");
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "dismiss",
      payload: { id: "t1" }
    });
  }
};
