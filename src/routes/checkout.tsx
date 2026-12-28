import { createFileRoute } from "@tanstack/react-router";
import { CheckoutPage } from "@/components/pricing-calculator/HiringPlanPages";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout | CandidHR.ai" }] }),
  component: CheckoutPage,
});
