import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/trust-security")({
  head: () => infoHead("trust-security"),
  component: () => <InfoPage slug="trust-security" />,
});
