import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/campus-graduate-hiring")({
  head: () => infoHead("campus-graduate-hiring"),
  component: () => <InfoPage slug="campus-graduate-hiring" />,
});
