import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/ai-resume-screening")({
  head: () => infoHead("ai-resume-screening"),
  component: () => <InfoPage slug="ai-resume-screening" />,
});
