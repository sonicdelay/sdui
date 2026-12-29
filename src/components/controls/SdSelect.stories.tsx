import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdSelect from "./SdSelect";

const meta = {
  title: "Controls/SdSelect",
  component: SdSelect,
  tags: ["autodocs"],
  args: {
    value: "sin",
    config: {
      label: "Wave",
      options: [
        { value: "sin", label: "Sine" },
        { value: "cos", label: "Cosine" }
      ]
    },
    onChange: fn()
  }
} satisfies Meta<typeof SdSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const select = within(canvasElement).getByRole("combobox");
    await expect(select).toHaveValue("sin");
    await userEvent.selectOptions(select, "cos");
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "change",
      payload: { value: "cos" }
    });
  }
};
