import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/reports-templates")({
  head: () => infoHead("reports-templates"),
  component: () => <InfoPage slug="reports-templates" />,
});
