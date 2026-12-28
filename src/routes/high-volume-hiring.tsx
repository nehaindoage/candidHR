import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/high-volume-hiring")({
  head: () => infoHead("high-volume-hiring"),
  component: () => <InfoPage slug="high-volume-hiring" />,
});
