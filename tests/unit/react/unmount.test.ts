// @vitest-environment jsdom
import { act, createElement, createRef } from "react";
import { createRoot } from "react-dom/client";
import { Bell } from "pulsoicon-react";
import type { IconHandle } from "pulsoicon-react/runtime/createIcon.js";
import { afterEach, describe, expect, it, vi } from "vitest";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("an icon that left the page", () => {
  it("ignores a late play / rest instead of throwing (a button's focus leaving while its icon is swapped out)", async () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    const ref = createRef<IconHandle>();
    await act(async () => root.render(createElement("button", null, createElement(Bell, { ref }))));
    const handle = ref.current!;
    await act(async () => root.render(createElement("button", null)));
    await expect(handle.stopAnimation()).resolves.toBeUndefined();
    await expect(handle.startAnimation()).resolves.toBeUndefined();
    root.unmount();
  });
});
