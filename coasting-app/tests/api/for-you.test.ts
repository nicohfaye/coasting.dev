import { GET } from "@/app/api/posts/for-you/route";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, jest } from "@jest/globals";

jest.mock("@/auth");
jest.mock("@/lib/db");
jest.mock("@/lib/types");

describe("GET /api/posts/for-you", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return 401 if user is not authenticated", async () => {
    const req = new NextRequest(
      new URL("http://localhost:3000/api/posts/for-you"),
    );
    const res = await GET(req);

    expect(res.status).toBe(401);
    const json = await res.json();
    expect(json).toEqual({ error: "Unauthorized" });
  });
});
