import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vite-plus/test";
import App from "../src/App.tsx";

describe("App", () => {
  let container: HTMLDivElement;

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container.remove();
  });

  let root: ReturnType<typeof createRoot> | undefined;

  it("renders the main onboarding content", () => {
    container = document.createElement("div");
    document.body.append(container);

    act(() => {
      root = createRoot(container);
      root.render(<App />);
    });

    expect(container.querySelector("h1")?.textContent).toBe("Get started");
    expect(container.textContent).toContain("Edit src/App.tsx and save to test HMR");
    expect(container.querySelector('img[alt="React logo"]')).not.toBeNull();
    expect(container.querySelector('img[alt="Vite logo"]')).not.toBeNull();
  });

  it("increments the counter when the button is clicked", () => {
    container = document.createElement("div");
    document.body.append(container);

    act(() => {
      root = createRoot(container);
      root.render(<App />);
    });

    const button = container.querySelector("button.counter");

    expect(button?.textContent).toBe("Count is 0");

    act(() => {
      button?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(button?.textContent).toBe("Count is 1");
  });
});
