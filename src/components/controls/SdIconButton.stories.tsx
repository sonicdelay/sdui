import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdIconButton from "./SdIconButton";

const meta = {
  title: "Controls/SdIconButton",
  component: SdIconButton,
  tags: ["autodocs"],
  args: {
    value: "save",
    config: { title: "Save", variant: "secondary" },
    onChange: fn()
  }
} satisfies Meta<typeof SdIconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByTitle("Save");
    await expect(button).toHaveClass("sd-icon-button", "sd-button--secondary");
    await userEvent.click(button);
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "save" }
    });
  }
};
