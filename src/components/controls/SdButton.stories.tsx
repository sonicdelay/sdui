import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdButton from "./SdButton";

const meta = {
  title: "Controls/SdButton",
  component: SdButton,
  tags: ["autodocs"],
  args: {
    value: "Save",
    onChange: fn()
  }
} satisfies Meta<typeof SdButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Save" });
    await expect(button).toHaveClass("sd-button--primary");
    await userEvent.click(button);
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "Save" }
    });
  }
};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <SdButton {...args} value="Primary" config={{ variant: "primary" }} />
      <SdButton {...args} value="Secondary" config={{ variant: "secondary" }} />
      <SdButton {...args} value="Ghost" config={{ variant: "ghost" }} />
      <SdButton {...args} value="Danger" config={{ variant: "danger" }} />
    </div>
  )
};

export const Disabled: Story = {
  args: { config: { disabled: true, variant: "secondary" } },
  play: async ({ args, canvasElement }) => {
    await expect(
      within(canvasElement).getByRole("button", { name: "Save" })
    ).toBeDisabled();
    await expect(args.onChange).not.toHaveBeenCalled();
  }
};
