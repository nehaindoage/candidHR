import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/enterprise-hiring")({
  head: () => infoHead("enterprise-hiring"),
  component: () => <InfoPage slug="enterprise-hiring" />,
});
