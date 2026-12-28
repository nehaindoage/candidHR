import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/integrations")({
  head: () => infoHead("integrations"),
  component: () => <InfoPage slug="integrations" />,
});
