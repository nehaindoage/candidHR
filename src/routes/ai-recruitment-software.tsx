import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/ai-recruitment-software")({
  head: () => infoHead("ai-recruitment-software"),
  component: () => <InfoPage slug="ai-recruitment-software" />,
});
