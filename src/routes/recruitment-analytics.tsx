import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/recruitment-analytics")({
  head: () => infoHead("recruitment-analytics"),
  component: () => <InfoPage slug="recruitment-analytics" />,
});
