import { render, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import {
  components,
  containerComponents,
  controlsComponents,
  registry,
  type SdComponentEvent,
  type SdComponentProps,
  type SdRegistryEntry
} from "../src";

const VALUES: Record<string, unknown> = {
  SdCounter: 0,
  SdDirectory: [],
  SdTree: { id: "root", title: "child" }
};

describe("component contract", () => {
  it("splits registered components into controls and container groups", () => {
    expect(Object.keys(controlsComponents).length).toBeGreaterThan(0);
    expect(Object.keys(containerComponents).length).toBeGreaterThan(0);
    expect(Object.keys(components)).toEqual([
      ...Object.keys(controlsComponents),
      ...Object.keys(containerComponents)
    ]);
    expect(Object.keys(registry)).toEqual(Object.keys(components));
    for (const [name, entry] of Object.entries(registry)) {
      expect(entry.kind).toBe(name in controlsComponents ? "controls" : "container");
    }
  });

  it("accepts value, config, onChange, eventIn, children, className and DOM props", () => {
    const onChange = vi.fn();
    for (const [name, entry] of Object.entries(registry) as Array<
      [string, SdRegistryEntry]
    >) {
      const Component = entry.component;
      let container: HTMLElement | undefined;
      expect(() => {
        container = render(
          <Component
            value={name in VALUES ? VALUES[name] : name}
            config={{ title: name }}
            eventIn={{ type: "noop" }}
            onChange={onChange}
            className="custom-class"
            data-testid={`sd-${name}`}
          >
            <span>child</span>
          </Component>
        ).container;
      }).not.toThrow();
      expect(container?.querySelector(".custom-class")).toBeInTheDocument();
      expect(within(container as HTMLElement).getByText("child")).toBeInTheDocument();
    }
    expect(onChange).toHaveBeenCalled();
  });

  it("types className via TClassname and has no wildcard props", () => {
    type Restricted = SdComponentProps<
      string,
      Record<string, unknown>,
      SdComponentEvent,
      ReactNode,
      "one" | "two"
    >;
    expectTypeOf<Restricted["className"]>().toEqualTypeOf<
      "one" | "two" | undefined
    >();
    expectTypeOf<SdComponentProps["className"]>().toEqualTypeOf<
      string | undefined
    >();
    // @ts-expect-error arbitrary props are rejected without a wildcard
    const invalidProps: SdComponentProps = { arbitrary: true };
    expect(invalidProps).toBeDefined();
  });
});
