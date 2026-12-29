import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdInput from "./SdInput";

const meta = {
  title: "Controls/SdInput",
  component: SdInput,
  tags: ["autodocs"],
  args: {
    value: "",
    config: { label: "Name", placeholder: "Your name" },
    onChange: fn()
  }
} satisfies Meta<typeof SdInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const field = within(canvasElement).getByPlaceholderText("Your name");
    await userEvent.type(field, "Ada");
    await expect(args.onChange).toHaveBeenLastCalledWith({
      type: "change",
      payload: { value: "Ada" }
    });
    await userEvent.keyboard("{Enter}");
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "submit",
      payload: { value: "Ada" }
    });
  }
};

export const Invalid: Story = {
  args: { config: { label: "Email", type: "email", invalid: true } },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole("textbox")
    ).toHaveAttribute("aria-invalid", "true");
  }
};
