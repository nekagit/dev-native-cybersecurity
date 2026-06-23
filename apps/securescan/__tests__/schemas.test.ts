import { describe, it, expect } from "vitest";
import { createProjectSchema, createScanSchema, registerSchema } from "@/lib/schemas";

describe("createProjectSchema", () => {
  it("accepts valid project", () => {
    const r = createProjectSchema.safeParse({ name: "Test", url: "https://example.com" });
    expect(r.success).toBe(true);
  });

  it("rejects non-http url", () => {
    const r = createProjectSchema.safeParse({ name: "Test", url: "ftp://example.com" });
    expect(r.success).toBe(false);
  });
});

describe("createScanSchema", () => {
  it("requires projectId", () => {
    const r = createScanSchema.safeParse({});
    expect(r.success).toBe(false);
  });
});

describe("registerSchema", () => {
  it("requires 8 char password", () => {
    const r = registerSchema.safeParse({ email: "a@b.com", password: "short", name: "A" });
    expect(r.success).toBe(false);
  });
});
