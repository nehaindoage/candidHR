import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/responsible-ai")({
  head: () => infoHead("responsible-ai"),
  component: () => <InfoPage slug="responsible-ai" />,
});
