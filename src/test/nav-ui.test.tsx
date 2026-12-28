import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

import { Nav } from "@/components/site/Nav";

it("opens desktop dropdowns and the mobile menu", async () => {
  const router = createRouter({
    routeTree: createRootRoute({ component: Nav }),
    history: createMemoryHistory(),
  });
  render(<RouterProvider router={router} />);

  const product = await screen.findByRole("button", { name: "Product" });
  fireEvent.click(product);
  expect(product.getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(product, { key: "Escape" });
  expect(product.getAttribute("aria-expanded")).toBe("false");

  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  const mobile = within(screen.getByRole("navigation", { name: "Mobile" }));
  fireEvent.click(mobile.getByRole("button", { name: "Company" }));
  expect(mobile.getByRole("link", { name: "Responsible AI" }).getAttribute("href")).toBe(
    "/responsible-ai",
  );
});
