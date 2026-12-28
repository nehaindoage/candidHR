import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/candidate-matching")({
  head: () => infoHead("candidate-matching"),
  component: () => <InfoPage slug="candidate-matching" />,
});
