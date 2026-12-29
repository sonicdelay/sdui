import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdTree from "./SdTree";

const meta = {
  title: "Controls/SdTree",
  component: SdTree,
  tags: ["autodocs"],
  args: {
    value: [
      {
        id: "src",
        title: "src",
        children: [
          { id: "index", title: "index.ts" },
          { id: "components", title: "components" }
        ]
      },
      { id: "readme", title: "README.md" }
    ],
    config: { defaultExpandedIds: ["src"], onSelect: fn() },
    onChange: fn()
  }
} satisfies Meta<typeof SdTree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("tree")).toBeInTheDocument();
    await expect(canvas.getByText("index.ts")).toBeInTheDocument();
    await userEvent.click(canvas.getByText("README.md"));
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "select",
      payload: { item: { id: "readme", title: "README.md" }, key: "readme" }
    });
  }
};
