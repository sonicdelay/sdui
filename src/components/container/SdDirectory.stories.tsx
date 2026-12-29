import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import type { SdDirectoryItem, SdDirectoryService } from "../../models/sd-directory";
import SdDirectory from "./SdDirectory";

const ITEMS: SdDirectoryItem[] = [
  { id: "alpha", title: "Alpha", subtitle: "First entry" },
  { id: "beta", title: "Beta" }
];

const service: SdDirectoryService = {
  load: async () => Promise.resolve(ITEMS)
};

const failingService: SdDirectoryService = {
  load: async () => Promise.reject(new Error("Service offline"))
};

const meta = {
  title: "Container/SdDirectory",
  component: SdDirectory,
  tags: ["autodocs"],
  args: {
    config: { title: "Entries", service },
    onChange: fn()
  }
} satisfies Meta<typeof SdDirectory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Loaded: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Alpha" })).toBeInTheDocument()
    );
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "loaded",
      payload: { value: ITEMS }
    });
    await userEvent.click(canvas.getByRole("button", { name: "Beta" }));
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "select",
      payload: { value: ITEMS[1] }
    });
  }
};

export const ErrorState: Story = {
  args: { config: { title: "Entries", service: failingService } },
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(within(canvasElement).getByText("Service offline")).toBeInTheDocument()
    );
  }
};
