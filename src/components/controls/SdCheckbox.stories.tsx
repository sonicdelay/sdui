import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdCheckbox from "./SdCheckbox";

const meta = {
  title: "Controls/SdCheckbox",
  component: SdCheckbox,
  tags: ["autodocs"],
  args: {
    value: false,
    config: { label: "Accept terms" },
    onChange: fn()
  }
} satisfies Meta<typeof SdCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const checkbox = within(canvasElement).getByRole("checkbox");
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "change",
      payload: { value: true }
    });
  }
};

export const Disabled: Story = {
  args: { value: true, config: { label: "Locked", disabled: true } },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole("checkbox")
    ).toBeDisabled();
  }
};
