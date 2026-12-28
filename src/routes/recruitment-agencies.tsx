import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/recruitment-agencies")({
  head: () => infoHead("recruitment-agencies"),
  component: () => <InfoPage slug="recruitment-agencies" />,
});
