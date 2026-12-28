import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/recruitment-automation")({
  head: () => infoHead("recruitment-automation"),
  component: () => <InfoPage slug="recruitment-automation" />,
});
