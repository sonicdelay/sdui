import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdDirectory, type SdDirectoryItem } from "../../src";

const ITEMS: SdDirectoryItem[] = [
  { id: "1", title: "Alpha", subtitle: "First" },
  { id: "2", title: "Beta" }
];

describe("SdDirectory", () => {
  it("loads entries from the injected service and emits loaded", async () => {
    const load = vi.fn().mockResolvedValue(ITEMS);
    const onChange = vi.fn();
    render(
      <SdDirectory config={{ title: "Entries", service: { load } }} onChange={onChange} />
    );

    expect(screen.getByText("loading")).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "Alpha" })).toBeInTheDocument();
    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.getByText("ready")).toBeInTheDocument();
    expect(load).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      type: "loaded",
      payload: { value: ITEMS }
    });
  });

  it("emits error and renders the message when the service fails", async () => {
    const load = vi.fn().mockRejectedValue(new Error("Service offline"));
    const onChange = vi.fn();
    render(<SdDirectory config={{ service: { load } }} onChange={onChange} />);

    expect(await screen.findByText("Service offline")).toBeInTheDocument();
    expect(screen.getByText("error")).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledWith({
      type: "error",
      payload: { message: "Service offline" }
    });
  });

  it("renders the empty message when no entries are returned", async () => {
    const load = vi.fn().mockResolvedValue([]);
    render(
      <SdDirectory
        config={{ service: { load }, emptyMessage: "Nothing here" }}
      />
    );

    expect(await screen.findByText("Nothing here")).toBeInTheDocument();
  });

  it("selects an entry and emits select", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SdDirectory value={ITEMS} onChange={onChange} />
    );

    await user.click(screen.getByRole("button", { name: "Beta" }));

    expect(onChange).toHaveBeenCalledWith({
      type: "select",
      payload: { value: ITEMS[1] }
    });
    expect(screen.getByRole("button", { name: "Beta" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  it("reloads on eventIn and on the reload button", async () => {
    const user = userEvent.setup();
    const load = vi.fn().mockResolvedValue(ITEMS);
    const service = { load };
    const config = { service };
    const onChange = vi.fn();
    const reloadEvent = { type: "reload" };
    const { rerender } = render(
      <SdDirectory
        config={config}
        eventIn={reloadEvent}
        onChange={onChange}
      />
    );

    await waitFor(() => expect(load).toHaveBeenCalledTimes(2));
    expect(onChange).toHaveBeenCalledWith(reloadEvent);

    rerender(<SdDirectory config={config} onChange={onChange} />);
    await user.click(screen.getByRole("button", { name: "Reload entries" }));
    await waitFor(() => expect(load).toHaveBeenCalledTimes(3));
  });
});
