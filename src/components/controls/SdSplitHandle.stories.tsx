import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdSplitHandle from "./SdSplitHandle";

const meta = {
  title: "Controls/SdSplitHandle",
  component: SdSplitHandle,
  tags: ["autodocs"],
  args: {
    config: {
      label: "Resize sidebar",
      sign: 1,
      orientation: "vertical",
      onResize: fn(),
      onReset: fn()
    },
    onChange: fn()
  }
} satisfies Meta<typeof SdSplitHandle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const separator = within(canvasElement).getByRole("separator", {
      name: "Resize sidebar"
    });
    separator.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "resize",
      payload: { value: 16, sign: 1 }
    });
    await userEvent.dblClick(separator);
    await expect(args.config?.onReset).toHaveBeenCalled();
  }
};
