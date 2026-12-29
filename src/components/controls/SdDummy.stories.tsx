import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import type { SdComponentEvent } from "../../models/sd-component-event";
import SdButton from "./SdButton";
import SdDummy from "./SdDummy";

const meta = {
  title: "Controls/SdDummy",
  component: SdDummy,
  tags: ["autodocs"],
  args: {
    value: "reference implementation",
    config: { title: "Dummy" },
    onChange: fn()
  }
} satisfies Meta<typeof SdDummy>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("reference implementation")).toBeInTheDocument();
    await userEvent.click(canvas.getByText("reference implementation"));
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "reference implementation" }
    });
  }
};

export const Actions: Story = {
  args: {
    value: { status: "ready" },
    config: {
      title: "Action demo",
      actions: { ping: fn() }
    }
  },
  render: (args) => {
    const Harness = () => {
      const [eventIn, setEventIn] = useState<SdComponentEvent>();
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <SdButton value="Send ping" onClick={() => setEventIn({ type: "ping" })} />
          {eventIn && <SdDummy {...args} eventIn={eventIn} />}
        </div>
      );
    };
    return <Harness />;
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Send ping" }));
    await expect(args.config?.actions?.ping).toHaveBeenCalledWith({
      type: "ping"
    });
  }
};
