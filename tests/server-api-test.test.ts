import { describe, expect, it } from "vite-plus/test";
import handler from "../src/server/api/test.ts";

describe("/api/test handler", () => {
  it("returns the Nitro greeting payload", () => {
    expect(handler({} as Parameters<typeof handler>[0])).toEqual({
      message: "Hello Nitro!",
    });
  });
});
