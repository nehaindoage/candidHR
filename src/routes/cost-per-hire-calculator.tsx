import { createFileRoute } from "@tanstack/react-router";
import { CalculatorPage } from "@/components/pricing-calculator/HiringPlanPages";

export const Route = createFileRoute("/cost-per-hire-calculator")({
  head: () => ({ meta: [{ title: "Build Your Hiring Plan | CandidHR.ai" }] }),
  component: CalculatorPage,
});
