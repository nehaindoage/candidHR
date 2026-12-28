import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { expect, it } from "vitest";

import { CalculatorView } from "@/components/pricing-calculator/CalculatorView";
import { computePlan, INITIAL } from "@/components/pricing-calculator/logic";

it("matches the supplied default prices", () => {
  const v = computePlan(INITIAL, () => {});
  expect([v.effText, v.recurringText, v.payTodayText]).toEqual(["100", "₹3,32,000", "₹3,91,760"]);
});

it("updates when toggles are used", () => {
  let latest = computePlan(INITIAL, () => {});
  function Harness() {
    const [s, set] = useState(INITIAL);
    latest = computePlan(s, (p: object) => set((o) => ({ ...o, ...p })));
    return <CalculatorView v={latest} />;
  }
  render(<Harness />);
  fireEvent.click(screen.getAllByRole("switch")[0]!);
  expect(latest.waOn).toBe(true);
  expect(latest.oneTimeText).toBe("₹10,000");
});
