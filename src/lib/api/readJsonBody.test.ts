import { describe, expect, it } from "vitest";
import { InvalidJsonBodyError, RequestBodyTooLargeError, readJsonBody } from "./readJsonBody";

function post(body: BodyInit, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/test", { method: "POST", body, headers });
}

describe("readJsonBody", () => {
  it("parses a small JSON body", async () => {
    await expect(readJsonBody(post(JSON.stringify({ a: 1 })))).resolves.toEqual({ a: 1 });
  });

  it("rejects an oversized body via Content-Length before reading it", async () => {
    const request = post("{}", { "content-length": "999999" });
    await expect(readJsonBody(request, 1024)).rejects.toBeInstanceOf(RequestBodyTooLargeError);
  });

  it("rejects an oversized body while streaming when Content-Length is missing", async () => {
    const big = JSON.stringify({ interests: Array.from({ length: 5000 }, () => "wine") });
    await expect(readJsonBody(post(big), 1024)).rejects.toBeInstanceOf(RequestBodyTooLargeError);
  });

  it("rejects malformed JSON", async () => {
    await expect(readJsonBody(post("{not json"))).rejects.toBeInstanceOf(InvalidJsonBodyError);
  });
});
