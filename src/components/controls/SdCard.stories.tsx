import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdButton from "./SdButton";
import SdCard from "./SdCard";
import SdText from "./SdText";

const meta = {
  title: "Controls/SdCard",
  component: SdCard,
  tags: ["autodocs"],
  args: {
    config: { title: "Panel" },
    children: <SdText value="Card content" />,
    onChange: fn()
  }
} satisfies Meta<typeof SdCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Panel" })).toBeInTheDocument();
    await expect(canvas.getByText("Card content")).toBeInTheDocument();
  }
};

export const CaptureChildEvents: Story = {
  args: {
    config: { title: "Child events", captureChildEvents: true },
    children: <SdButton value="Action" onChange={fn()} />
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Action" }));
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "Action" }
    });
  }
};
