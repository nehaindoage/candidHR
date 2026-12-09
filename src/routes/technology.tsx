import { createFileRoute } from "@tanstack/react-router";
import TechnologyIndustryPage from "@/industries/TechnologyIndustryPage";

export const Route = createFileRoute("/technology")({
  component: TechnologyIndustryPage,
});