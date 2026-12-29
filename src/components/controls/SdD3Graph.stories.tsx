import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdD3Graph from "./SdD3Graph";

const meta = {
  title: "Controls/SdD3Graph",
  component: SdD3Graph,
  tags: ["autodocs"],
  args: {
    value: {
      points: [
        { x: 1, y: 2 },
        { x: 2, y: 4 },
        { x: 3, y: 3 }
      ]
    },
    config: {
      title: "Scatter",
      width: 360,
      height: 240,
      xLabel: "X",
      yLabel: "Y"
    },
    onChange: fn()
  }
} satisfies Meta<typeof SdD3Graph>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Scatter")).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll(".d3graph-point")).toHaveLength(3);
    await userEvent.click(canvas.getByRole("img", { name: "Scatter" }));
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: args.value }
    });
  }
};
