import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdTree } from "../../src";

describe("SdTree", () => {
  it("expands nodes, selects items and emits select", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const value = [
      {
        id: "src",
        title: "src",
        children: [{ id: "index", title: "index.ts" }]
      }
    ];
    render(
      <SdTree value={value} config={{ defaultExpandedIds: ["src"] }} onChange={onChange} />
    );

    expect(screen.getByRole("tree")).toBeInTheDocument();
    await user.click(screen.getByText("index.ts"));
    expect(onChange).toHaveBeenCalledWith({
      type: "select",
      payload: { item: { id: "index", title: "index.ts" }, key: "index" }
    });
  });

  it("supports a custom item template", () => {
    render(
      <SdTree
        value={[{ id: "a", title: "Alpha" }]}
        className="extra"
      >
        {(item) => <li>Node: {item.title}</li>}
      </SdTree>
    );
    expect(screen.getByText("Node: Alpha")).toBeInTheDocument();
  });
});
