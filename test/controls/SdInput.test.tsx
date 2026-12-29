import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdInput } from "../../src";

describe("SdInput", () => {
  it("renders label, placeholder and initial value", () => {
    render(
      <SdInput
        value="Ada"
        config={{ label: "Name", placeholder: "Your name" }}
      />
    );
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Your name")).toHaveValue("Ada");
  });

  it("emits change with the typed value and calls DOM onChange first", async () => {
    const user = userEvent.setup();
    const order: string[] = [];
    const onChange = vi.fn();
    render(
      <SdInput
        value=""
        onChange={(event) => {
          order.push("sd");
          onChange(event);
        }}
        {...{ "data-testid": "field" }}
      />
    );
    const field = screen.getByTestId("field");
    field.addEventListener("input", () => order.push("dom"));

    await user.type(field, "abc");

    expect(order[0]).toBe("dom");
    expect(order.at(-1)).toBe("sd");
    expect(onChange).toHaveBeenLastCalledWith({
      type: "change",
      payload: { value: "abc" }
    });
  });

  it("emits submit on Enter", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SdInput value="query" onChange={onChange} />);

    await user.type(screen.getByRole("textbox"), "{Enter}");

    expect(onChange).toHaveBeenCalledWith({
      type: "submit",
      payload: { value: "query" }
    });
  });

  it("applies name from config", () => {
    render(<SdInput config={{ name: "search" }} />);
    expect(screen.getByRole("textbox")).toHaveAttribute("name", "search");
  });

  it("supports disabled and invalid config", () => {
    render(<SdInput config={{ disabled: true, invalid: true, type: "email" }} />);
    const field = screen.getByRole("textbox");
    expect(field).toBeDisabled();
    expect(field).toHaveAttribute("type", "email");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveClass("sd-input__field--invalid");
  });
});
