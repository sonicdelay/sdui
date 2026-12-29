import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdText from "./SdText";

const meta = {
  title: "Controls/SdText",
  component: SdText,
  tags: ["autodocs"],
  args: {
    value: "Hello from SdText",
    onChange: fn()
  }
} satisfies Meta<typeof SdText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const text = within(canvasElement).getByText("Hello from SdText");
    await expect(text.tagName).toBe("P");
    await userEvent.click(text);
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "Hello from SdText" }
    });
  }
};

export const Heading: Story = {
  args: { config: { tag: "h2", tone: "success" } },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole("heading", { level: 2 })
    ).toHaveClass("sd-text--success");
  }
};

export const Tones: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
      <SdText {...args} value="Default" config={{ tone: "default" }} />
      <SdText {...args} value="Muted" config={{ tone: "muted" }} />
      <SdText {...args} value="Success" config={{ tone: "success" }} />
      <SdText {...args} value="Warning" config={{ tone: "warning" }} />
      <SdText {...args} value="Danger" config={{ tone: "danger" }} />
    </div>
  )
};
