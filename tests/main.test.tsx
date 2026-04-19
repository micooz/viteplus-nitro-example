import { beforeEach, describe, expect, it, vi } from "vite-plus/test";

const renderMock = vi.fn();
const createRootMock = vi.fn(() => ({ render: renderMock }));

vi.mock("react-dom/client", () => ({
  createRoot: createRootMock,
}));

vi.mock("../src/App.tsx", () => ({
  default: () => <div data-testid="mock-app">Mock App</div>,
}));

describe("main entry", () => {
  beforeEach(() => {
    createRootMock.mockClear();
    renderMock.mockClear();
    document.body.innerHTML = '<div id="app"></div>';
  });

  it("mounts App into the app element through StrictMode", async () => {
    await import("../src/main.tsx");

    const appElement = document.getElementById("app");

    expect(createRootMock).toHaveBeenCalledTimes(1);
    expect(createRootMock).toHaveBeenCalledWith(appElement);
    expect(renderMock).toHaveBeenCalledTimes(1);

    const renderedElement = renderMock.mock.calls[0]?.[0];
    expect(renderedElement?.type).toBeTruthy();
    expect(renderedElement.props.children.type).toBeTypeOf("function");
  });
});
