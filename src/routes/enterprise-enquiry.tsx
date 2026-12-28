import { createFileRoute } from "@tanstack/react-router";
import { EnquiryPage } from "@/components/pricing-calculator/HiringPlanPages";

export const Route = createFileRoute("/enterprise-enquiry")({
  head: () => ({ meta: [{ title: "Talk to Enterprise Sales | CandidHR.ai" }] }),
  component: EnquiryPage,
});
