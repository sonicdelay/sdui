import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdApplication } from "../../src";

describe("SdApplication", () => {
  it("renders brand, nav, user and main content and emits shell events", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SdApplication
        value="Main view"
        className="extra"
        data-testid="app"
        config={{
          brand: "sdUI",
          activeHref: "/docs",
          user: { username: "ada", role: "admin" },
          navItems: [
            { href: "/docs", label: "Docs", icon: "file" },
            { href: "/admin", label: "Admin", icon: "tools" }
          ]
        }}
        onChange={onChange}
      />
    );

    expect(screen.getByTestId("app")).toHaveClass("sd-application", "extra");
    expect(screen.getByText("sdUI")).toBeInTheDocument();
    expect(screen.getByText("Main view")).toBeInTheDocument();
    expect(screen.getByText("ada (admin)")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Docs/ })).toHaveClass(
      "sd-application__nav-item--active"
    );

    await user.click(screen.getByRole("button", { name: "Toggle theme" }));
    expect(onChange).toHaveBeenCalledWith({ type: "toggle-theme" });
    await user.click(screen.getByRole("button", { name: /Admin/ }));
    expect(onChange).toHaveBeenCalledWith({
      type: "navigate",
      payload: { href: "/admin" }
    });
    await user.click(screen.getByRole("button", { name: "Logout" }));
    expect(onChange).toHaveBeenCalledWith({ type: "logout" });
  });
});
