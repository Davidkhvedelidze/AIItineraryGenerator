import { beforeEach, describe, expect, it, vi } from "vitest";

const { fetchMock } = vi.hoisted(() => ({ fetchMock: vi.fn() }));
vi.mock("@/lib/sanity/client", () => ({ sanityClient: { fetch: fetchMock } }));
import { fetchSanity } from "./fetch";

describe("Sanity transport failures", () => {
  beforeEach(() => { fetchMock.mockReset(); });

  it("retries a temporary socket error and returns the document", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"));
    fetchMock.mockResolvedValueOnce({ slug: "new-article" });
    await expect(fetchSanity("query", {}, { cache: "no-store" })).resolves.toEqual({ slug: "new-article" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("propagates persistent transport errors instead of reporting a missing document", async () => {
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));
    await expect(fetchSanity("query", {}, { cache: "no-store" })).rejects.toThrow("fetch failed");
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("does not retry a non-transient client error", async () => {
    fetchMock.mockRejectedValue(Object.assign(new Error("bad query"), { statusCode: 400 }));
    await expect(fetchSanity("query", {}, { cache: "no-store" })).rejects.toThrow("bad query");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
