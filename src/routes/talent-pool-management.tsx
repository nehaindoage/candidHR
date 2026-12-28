import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/talent-pool-management")({
  head: () => infoHead("talent-pool-management"),
  component: () => <InfoPage slug="talent-pool-management" />,
});
