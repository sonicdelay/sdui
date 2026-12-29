import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import SdApplication from "./SdApplication";

const meta = {
  title: "Controls/SdApplication",
  component: SdApplication,
  tags: ["autodocs"],
  args: {
    value: "Dashboard content",
    config: {
      brand: "sdUI",
      theme: "light",
      activeHref: "/dashboard",
      user: { username: "ada", role: "admin" },
      navItems: [
        { href: "/dashboard", label: "Dashboard", icon: "home" },
        { href: "/admin", label: "Admin", icon: "tools" }
      ]
    },
    onChange: fn()
  }
} satisfies Meta<typeof SdApplication>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Dashboard content")).toBeInTheDocument();
    await expect(canvas.getByText("ada (admin)")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Toggle theme" }));
    await expect(args.onChange).toHaveBeenCalledWith({ type: "toggle-theme" });
    await userEvent.click(canvas.getByRole("button", { name: /Dashboard/ }));
    await expect(args.onChange).toHaveBeenCalledWith({
      type: "navigate",
      payload: { href: "/dashboard" }
    });
    await userEvent.click(canvas.getByRole("button", { name: "Logout" }));
    await expect(args.onChange).toHaveBeenCalledWith({ type: "logout" });
  }
};
