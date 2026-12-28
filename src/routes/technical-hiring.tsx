import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/technical-hiring")({
  head: () => infoHead("technical-hiring"),
  component: () => <InfoPage slug="technical-hiring" />,
});
