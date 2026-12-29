import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdTextarea from "./SdTextarea";

const meta = {
  title: "Controls/SdTextarea",
  component: SdTextarea,
  tags: ["autodocs"],
  args: {
    value: "",
    config: { label: "Notes", rows: 3 },
    onChange: fn()
  }
} satisfies Meta<typeof SdTextarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const Harness = () => {
      const [value, setValue] = useState("");
      return (
        <SdTextarea
          {...args}
          value={value}
          onChange={(event) => {
            setValue(
              event.payload &&
              typeof event.payload === "object" &&
              "value" in event.payload
                ? String((event.payload as { value: unknown }).value)
                : ""
            );
            args.onChange?.(event);
          }}
        />
      );
    };
    return <Harness />;
  },
  play: async ({ args, canvasElement }) => {
    const field = within(canvasElement).getByRole("textbox", { name: "Notes" });
    await userEvent.type(field, "hello");
    await expect(args.onChange).toHaveBeenLastCalledWith({
      type: "change",
      payload: { value: "hello" }
    });
  }
};
