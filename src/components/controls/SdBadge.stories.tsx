import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import SdBadge from "./SdBadge";

const meta = {
  title: "Controls/SdBadge",
  component: SdBadge,
  tags: ["autodocs"],
  args: { value: "Neutral" }
} satisfies Meta<typeof SdBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByText("Neutral")
    ).toHaveClass("sd-badge--neutral");
  }
};

export const Tones: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <SdBadge {...args} value="Neutral" config={{ tone: "neutral" }} />
      <SdBadge {...args} value="Success" config={{ tone: "success" }} />
      <SdBadge {...args} value="Warning" config={{ tone: "warning" }} />
      <SdBadge {...args} value="Danger" config={{ tone: "danger" }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Success")).toHaveClass("sd-badge--success");
    await expect(canvas.getByText("Warning")).toHaveClass("sd-badge--warning");
    await expect(canvas.getByText("Danger")).toHaveClass("sd-badge--danger");
  }
};
