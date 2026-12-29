import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import type { SdComponentEvent } from "../../models/sd-component-event";
import SdButton from "../controls/SdButton";
import SdCounter from "./SdCounter";

const meta = {
  title: "Container/SdCounter",
  component: SdCounter,
  tags: ["autodocs"],
  args: {
    value: 2,
    config: { step: 2, min: 0, max: 10, label: "Even counter" },
    onChange: fn()
  }
} satisfies Meta<typeof SdCounter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("2")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Increment" }));
    await expect(canvas.getByText("4")).toBeInTheDocument();
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "increment",
      payload: { value: 4 }
    });
  }
};

export const CommandDriven: Story = {
  render: (args) => {
    const Harness = () => {
      const [eventIn, setEventIn] = useState<SdComponentEvent>();
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <SdCounter {...args} eventIn={eventIn} />
          <SdButton
            value="Command +"
            onClick={() => setEventIn({ type: "increment" })}
          />
          <SdButton value="Reset" onClick={() => setEventIn({ type: "reset" })} />
        </div>
      );
    };
    return <Harness />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Command +" }));
    await expect(canvas.getByText("4")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(canvas.getByText("2")).toBeInTheDocument();
  }
};
