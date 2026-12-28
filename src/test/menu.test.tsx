import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { PAGES } from "@/components/info/pages";
import { MENU } from "@/components/site/menu";
import { routeTree } from "@/routeTree.gen";

describe("Menu links", () => {
  it("match a route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const links = [
      ...MENU.flatMap((m) => [m.to, ...(m.items ?? []).map((i) => i[1])]),
      ...Object.values(PAGES).flatMap((p) => p.related.map((r) => r[1])),
    ];
    for (const to of links) {
      expect(router.matchRoutes(to).at(-1)?.routeId, to).not.toBe(rootRouteId);
    }
  });
});

it("gives every new page its own hero panel and questions", async () => {
  const { DETAILS } = await import("@/components/info/details");
  expect(Object.keys(DETAILS).sort()).toEqual(Object.keys(PAGES).sort());
});
