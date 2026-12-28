import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/candidate-assessment")({
  head: () => infoHead("candidate-assessment"),
  component: () => <InfoPage slug="candidate-assessment" />,
});
