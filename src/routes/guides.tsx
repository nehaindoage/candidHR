import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/guides")({
  head: () => infoHead("guides"),
  component: () => <InfoPage slug="guides" />,
});
