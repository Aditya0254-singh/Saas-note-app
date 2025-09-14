import type { NextApiRequest } from "next";

export function getUserFromRequest(req: NextApiRequest) {
  return { id: 1, email: "test@example.com", name: "Test User" };
}

